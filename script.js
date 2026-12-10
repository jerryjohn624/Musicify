/* =========================================
   MUSICIFY — MAIN APP
   Song data + lyrics live in data.js, shared helpers in common.js.
   Pop-up windows (lyrics / artist / zoom) are separate HTML pages
   that stay in sync through postMessage (see bridge.js).
========================================= */
"use strict";

(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------
     STORAGE (safe even if localStorage is blocked)
  --------------------------------------- */
  const KEY = {
    liked: "musicify:v2:liked",
    recent: "musicify:v2:recent",
    playlists: "musicify:v2:playlists",
    prefs: "musicify:v2:prefs"
  };

  function load(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw == null ? fallback : JSON.parse(raw);
    } catch { return fallback; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ }
  }
  const uid = () => Math.random().toString(36).slice(2, 10);

  /* Older versions saved songs by position (0, 1, 2…). Convert once. */
  (function migrateOldData() {
    try {
      if (localStorage.getItem(KEY.liked) !== null ||
          localStorage.getItem(KEY.recent) !== null ||
          localStorage.getItem(KEY.playlists) !== null) return;
      const toIds = list => (Array.isArray(list) ? list : []).map(n => songs[n] && songs[n].id).filter(Boolean);
      const oldLiked = toIds(JSON.parse(localStorage.getItem("musicify-liked") || "[]"));
      const oldRecent = toIds(JSON.parse(localStorage.getItem("musicify-recent") || "[]"));
      const oldLists = JSON.parse(localStorage.getItem("musicify-playlists") || "[]");
      const lists = (Array.isArray(oldLists) ? oldLists : []).map(p => ({
        id: uid(), name: String(p.name || "Playlist").slice(0, 40), songs: toIds(p.songs)
      }));
      save(KEY.liked, oldLiked);
      save(KEY.recent, oldRecent);
      save(KEY.playlists, lists);
    } catch { /* nothing to migrate */ }
  })();

  const validId = id => songById.has(id);
  const prefs = Object.assign({ volume: 0.7, shuffle: false, repeat: "off" }, load(KEY.prefs, {}));

  /* ---------------------------------------
     STATE
  --------------------------------------- */
  const state = {
    index: -1,                       // nothing is selected when the app opens
    queue: [],                       // ids of the list the current song was played from
    shuffle: !!prefs.shuffle,
    repeat: ["off", "all", "one"].includes(prefs.repeat) ? prefs.repeat : "off",
    liked: new Set(load(KEY.liked, []).filter(validId)),
    recent: load(KEY.recent, []).filter(validId),
    playlists: (load(KEY.playlists, []) || [])
      .filter(p => p && typeof p.name === "string")
      .map(p => ({ id: p.id || uid(), name: p.name.slice(0, 40), songs: (p.songs || []).filter(validId) })),
    mood: "all",
    query: "",
    view: "home",
    focusPlaylist: null
  };

  const cur = () => (state.index >= 0 ? songs[state.index] : null);

  function persist() {
    save(KEY.liked, [...state.liked]);
    save(KEY.recent, state.recent);
    save(KEY.playlists, state.playlists);
  }
  function savePrefs() {
    save(KEY.prefs, { volume: audio.volume, shuffle: state.shuffle, repeat: state.repeat });
  }

  /* ---------------------------------------
     ELEMENTS
  --------------------------------------- */
  const audio = $("#audioPlayer");
  const searchInput = $("#searchInput");
  const searchClear = $("#searchClear");
  const songList = $("#songList");
  const songCount = $("#songCount");
  const exploreTitle = $("#exploreTitle");

  const playerImg = $("#currentSongImage");
  const playerIcon = $("#playerCoverIcon");
  const playerTitle = $("#currentSongTitle");
  const playerArtist = $("#currentSongArtist");
  const playBtn = $("#playButton");
  const prevBtn = $("#prevButton");
  const nextBtn = $("#nextButton");
  const shuffleBtn = $("#shuffleButton");
  const repeatBtn = $("#repeatButton");
  const likeBtn = $("#likeButton");
  const progressBar = $("#progressBar");
  const volumeBar = $("#volumeBar");
  const muteBtn = $("#muteButton");
  const currentTimeText = $("#currentTime");
  const durationText = $("#duration");

  const sidebar = $("#sidebar");
  const scrim = $("#scrim");
  const menuToggle = $("#menuToggle");
  const npToggle = $("#npToggle");
  const nowPlaying = $("#nowPlaying");

  const overlay = $("#windowOverlay");
  const frame = $("#windowFrame");
  const toastEl = $("#toast");

  /* ---------------------------------------
     SMALL UTILITIES
  --------------------------------------- */
  let toastTimer;
  function toast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2800);
  }

  function highlight(text, query) {
    const q = query.trim();
    if (!q) return text;
    const at = text.toLowerCase().indexOf(q.toLowerCase());
    if (at < 0) return text;
    return [text.slice(0, at), h("mark", {}, text.slice(at, at + q.length)), text.slice(at + q.length)];
  }

  const durationLabel = song => (song.duration ? formatTime(song.duration) : "--:--");
  const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

  /* =========================================
     MENU (hidden until the ☰ button is clicked)
  ========================================= */
  function openMenu() {
    closeNowPlayingDrawer();
    sidebar.classList.add("open");
    scrim.hidden = false;
    requestAnimationFrame(() => scrim.classList.add("show"));
    menuToggle.setAttribute("aria-expanded", "true");
    const first = $(".nav-link", sidebar);
    if (first) setTimeout(() => first.focus({ preventScroll: true }), 50);
  }

  function closeMenu(restoreFocus = true) {
    if (!sidebar.classList.contains("open")) return;
    sidebar.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    hideScrimIfIdle();
    if (restoreFocus) menuToggle.focus({ preventScroll: true });
  }

  function openNowPlayingDrawer() {
    closeMenu(false);
    document.body.classList.add("np-open");
    npToggle.setAttribute("aria-expanded", "true");
    scrim.hidden = false;
    requestAnimationFrame(() => scrim.classList.add("show"));
  }

  function closeNowPlayingDrawer() {
    if (!document.body.classList.contains("np-open")) return;
    document.body.classList.remove("np-open");
    npToggle.setAttribute("aria-expanded", "false");
    hideScrimIfIdle();
  }

  function hideScrimIfIdle() {
    if (sidebar.classList.contains("open") || document.body.classList.contains("np-open")) return;
    scrim.classList.remove("show");
    setTimeout(() => { if (!scrim.classList.contains("show")) scrim.hidden = true; }, 250);
  }

  menuToggle.addEventListener("click", () => (sidebar.classList.contains("open") ? closeMenu() : openMenu()));
  $("#menuClose").addEventListener("click", () => closeMenu());
  scrim.addEventListener("click", () => { closeMenu(false); closeNowPlayingDrawer(); });
  npToggle.addEventListener("click", () =>
    document.body.classList.contains("np-open") ? closeNowPlayingDrawer() : openNowPlayingDrawer());
  $("#npClose").addEventListener("click", closeNowPlayingDrawer);

  /* =========================================
     ROUTING — Home, Liked, Recent and Playlists are separate windows
  ========================================= */
  const VIEWS = ["home", "liked", "recent", "playlists"];
  const VIEW_TITLES = {
    home: "Musicify | Feel Every Beat",
    liked: "Liked songs | Musicify",
    recent: "Recently played | Musicify",
    playlists: "Your playlists | Musicify"
  };

  function go(name) {
    if (location.hash === `#${name}`) route();
    else location.hash = name;
  }

  function showView(view) {
    state.view = view;
    VIEWS.forEach(v => { $(`#view-${v}`).hidden = v !== view; });
    document.title = VIEW_TITLES[view] || VIEW_TITLES.home;
    if (view === "liked") renderLiked();
    if (view === "recent") renderRecent();
    if (view === "playlists") renderPlaylists();
    if (view === "home") { renderExplore(); renderHomePlaylists(); }
  }

  function setActiveNav(hash) {
    $$(".nav-link", sidebar).forEach(link => {
      const on = link.dataset.nav === hash;
      link.classList.toggle("active", on);
      if (on) link.setAttribute("aria-current", "page"); else link.removeAttribute("aria-current");
    });
  }

  function scrollToId(id, focusSelector) {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    if (focusSelector) setTimeout(() => $(focusSelector)?.focus({ preventScroll: true }), 350);
  }

  function route() {
    const hash = (location.hash || "#home").slice(1);
    let view = "home";
    let anchor = null;
    if (VIEWS.includes(hash)) view = hash;
    else if (hash === "explore" || hash === "create-playlist") anchor = hash;

    showView(view);
    setActiveNav(hash === "" ? "home" : hash);
    closeMenu(false);

    if (anchor === "explore") scrollToId("explore");
    else if (anchor === "create-playlist") scrollToId("create-playlist", "#playlistName");
    else window.scrollTo(0, 0);

    if (view === "playlists" && state.focusPlaylist) {
      const id = state.focusPlaylist;
      state.focusPlaylist = null;
      requestAnimationFrame(() => scrollToId(`pl-${id}`));
    }
  }

  window.addEventListener("hashchange", route);

  /* =========================================
     SONG ROWS (shared by Explore, Liked, Recent, Playlists)
  ========================================= */
  function contextIds(ctx) {
    if (ctx === "explore") return searchSongs().map(r => r.song.id);
    if (ctx === "liked") return [...state.liked].reverse();
    if (ctx === "recent") return state.recent.slice();
    if (ctx && ctx.startsWith("pl:")) {
      const pl = state.playlists.find(p => p.id === ctx.slice(3));
      return pl ? pl.songs.slice() : [];
    }
    return songs.map(s => s.id);
  }

  function songRow(song, { ctx, number, query = "", hit = null, removeFrom = null }) {
    const cover = h("img", { alt: "", loading: "lazy" });
    setImage(cover, song.image);

    const info = h("div", { class: "row-song-info" },
      h("div", { class: "row-title" }, highlight(song.title, query)),
      h("div", { class: "row-artist" }, highlight(song.artist, query)),
      hit ? h("div", { class: "row-hit" }, icon("fa-solid fa-quote-left"), " ", highlight(hit, query)) : null
    );

    const actions = h("div", { class: "row-actions" },
      h("button", { class: "row-btn row-play", type: "button", dataset: { action: "play" }, "aria-label": `Play ${song.title}` },
        icon("fa-solid fa-play"), h("span", {}, "PLAY")),
      h("button", { class: "row-btn row-zoom", type: "button", dataset: { action: "zoom" }, "aria-label": `Zoom ${song.title}` },
        icon("fa-solid fa-expand"), h("span", {}, "ZOOM")),
      h("button", { class: "row-icon like-btn", type: "button", dataset: { action: "like", id: song.id }, "aria-label": `Like ${song.title}` },
        icon("fa-regular fa-heart")),
      h("button", { class: "row-icon", type: "button", dataset: { action: "add" }, "aria-label": `Add ${song.title} to a playlist`, "aria-haspopup": "true" },
        icon("fa-solid fa-plus")),
      removeFrom
        ? h("button", { class: "row-icon", type: "button", dataset: { action: "remove", playlist: removeFrom }, "aria-label": `Remove ${song.title} from this playlist` },
            icon("fa-solid fa-xmark"))
        : null
    );

    return h("div", { class: "song-row", role: "row", dataset: { id: song.id, ctx, title: song.title } },
      h("span", { class: "row-number" },
        h("span", { class: "num" }, String(number).padStart(2, "0")),
        h("span", { class: "eq", "aria-hidden": "true" }, h("span"), h("span"), h("span"))
      ),
      h("div", { class: "row-song" }, cover, info),
      h("span", { class: "row-mood" }, capitalize(song.mood)),
      h("span", { class: "row-duration", dataset: { dur: song.id } }, durationLabel(song)),
      actions
    );
  }

  /* =========================================
     EXPLORE + ALL SONGS (one list)
  ========================================= */
  function searchSongs() {
    const q = state.query.trim().toLowerCase();
    const results = [];
    songs.forEach(song => {
      if (state.mood !== "all" && song.mood !== state.mood) return;
      if (!q) { results.push({ song, hit: null }); return; }

      const text = `${song.title} ${song.artist} ${song.mood}`.toLowerCase();
      if (text.includes(q)) { results.push({ song, hit: null }); return; }

      if (q.length >= 3 && song.lyrics) {
        const line = song.lyrics.find(l => l.text.toLowerCase().includes(q));
        if (line) results.push({ song, hit: line.text });
      }
    });
    return results;
  }

  function renderExplore() {
    const q = state.query.trim();
    const results = searchSongs();

    exploreTitle.textContent = q ? "Search results" : state.mood === "all" ? "All songs" : `${capitalize(state.mood)} songs`;
    songCount.textContent = q
      ? `${plural(results.length, "result")} for “${q}”`
      : plural(results.length, "song");

    if (!results.length) {
      songList.replaceChildren(
        h("div", { class: "empty-state" },
          icon("fa-solid fa-magnifying-glass"),
          h("p", {}, q ? `No songs match “${q}”.` : "No songs in this mood yet."),
          h("button", { class: "ghost-button", type: "button", dataset: { action: "clear-filters" } }, "Clear search & filters")
        )
      );
      return;
    }

    songList.replaceChildren(
      ...results.map((r, i) => songRow(r.song, { ctx: "explore", number: r.song.idx + 1, query: q, hit: r.hit }))
    );
    syncPlaying();
    syncLikes();
  }

  /* ---------- search: filter in place, then lead the user to the songs ---------- */
  function revealResults() {
    const section = $("#explore");
    const top = section.getBoundingClientRect().top;
    if (top < 60 || top > window.innerHeight * 0.55) {
      section.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }
  }

  let searchTimer;
  function runSearch() {
    state.query = searchInput.value;
    searchClear.hidden = !state.query;
    if (state.view !== "home") {
      // Take the user to the songs (route() renders and scrolls)
      if (location.hash === "#explore") route(); else location.hash = "explore";
      return;
    }
    renderExplore();
    if (state.query.trim()) revealResults();
  }

  searchInput.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(runSearch, 140);
  });

  $("#searchForm").addEventListener("submit", event => {
    event.preventDefault();
    clearTimeout(searchTimer);
    runSearch();
    const first = $(".row-play", songList);
    if (first) first.focus({ preventScroll: true });
  });

  function clearSearch() {
    searchInput.value = "";
    state.query = "";
    searchClear.hidden = true;
    if (state.view === "home") renderExplore();
  }
  searchClear.addEventListener("click", () => { clearSearch(); searchInput.focus(); });

  $$(".category-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      $$(".category-chip").forEach(c => c.classList.toggle("active", c === chip));
      state.mood = chip.dataset.category || "all";
      renderExplore();
    });
  });

  /* =========================================
     LIBRARY WINDOWS
  ========================================= */
  function emptyState(iconClass, text, buttonLabel, target) {
    return h("div", { class: "empty-state" },
      icon(iconClass),
      h("p", {}, text),
      buttonLabel ? h("button", { class: "ghost-button", type: "button", dataset: { action: "nav", target } }, buttonLabel) : null
    );
  }

  function renderLiked() {
    const ids = [...state.liked].reverse();
    $("#likedCount").textContent = plural(ids.length, "song");
    $("#likedList").replaceChildren(
      ...(ids.length
        ? ids.map((id, i) => songRow(songById.get(id), { ctx: "liked", number: i + 1 }))
        : [emptyState("fa-regular fa-heart", "Songs you heart will appear here.", "Browse songs", "explore")])
    );
    syncPlaying(); syncLikes(true);
  }

  function renderRecent() {
    const ids = state.recent;
    $("#clearRecent").hidden = !ids.length;
    $("#recentList").replaceChildren(
      ...(ids.length
        ? ids.map((id, i) => songRow(songById.get(id), { ctx: "recent", number: i + 1 }))
        : [emptyState("fa-solid fa-clock-rotate-left", "Songs you play will show up here.", "Choose a song", "explore")])
    );
    syncPlaying(); syncLikes(true);
  }

  function renderPlaylists() {
    const list = $("#playlistsList");
    if (!state.playlists.length) {
      list.replaceChildren(emptyState("fa-solid fa-list", "No playlists yet. Create your first one from Home.", "Create a playlist", "create-playlist"));
      return;
    }

    list.replaceChildren(
      ...state.playlists.map(pl => {
        const rows = pl.songs.length
          ? pl.songs.map((id, i) => songRow(songById.get(id), { ctx: `pl:${pl.id}`, number: i + 1, removeFrom: pl.id }))
          : [h("p", { class: "library-empty" }, "This playlist is empty. Use the + button on any song to add it.")];

        return h("section", { class: "playlist-block", id: `pl-${pl.id}`, "aria-label": pl.name },
          h("div", { class: "playlist-heading" },
            h("div", {},
              h("h3", {}, pl.name),
              h("span", { class: "song-count" }, plural(pl.songs.length, "song"))
            ),
            h("div", { class: "playlist-actions" },
              h("button", { class: "ghost-button", type: "button", disabled: !pl.songs.length, dataset: { action: "play-playlist", id: pl.id } },
                icon("fa-solid fa-play"), " Play all"),
              h("button", { class: "ghost-button danger", type: "button", dataset: { action: "delete-playlist", id: pl.id }, "aria-label": `Delete ${pl.name}` },
                icon("fa-regular fa-trash-can"), h("span", {}, " Delete"))
            )
          ),
          h("div", { class: "lib-list" }, ...rows)
        );
      })
    );
    syncPlaying(); syncLikes(true);
  }

  $("#clearRecent").addEventListener("click", () => {
    state.recent = [];
    persist();
    renderRecent();
    updateCounts();
    toast("History cleared.");
  });

  /* ---------- counts in the menu ---------- */
  function updateCounts() {
    const counts = { liked: state.liked.size, recent: state.recent.length, playlists: state.playlists.length };
    $$("[data-count]").forEach(el => {
      const n = counts[el.dataset.count] || 0;
      el.textContent = n ? String(n) : "";
    });
  }

  /* =========================================
     PLAYLISTS ON HOME (create form) + "add to playlist" menu
  ========================================= */
  const playlistForm = $("#playlistForm");
  const playlistName = $("#playlistName");
  const playlistMessage = $("#playlistMessage");

  function formMessage(text, isError = false) {
    playlistMessage.textContent = text;
    playlistMessage.classList.toggle("error", isError);
  }

  function renderHomePlaylists() {
    const holder = $("#homePlaylists");
    $("#playlistAddWrap").hidden = !cur();
    holder.replaceChildren(
      ...state.playlists.map(pl =>
        h("button", { class: "chip", type: "button", dataset: { action: "open-playlist", id: pl.id } },
          icon("fa-solid fa-list"), " ", pl.name, h("small", {}, ` · ${plural(pl.songs.length, "song")}`))
      )
    );
  }

  playlistForm.addEventListener("submit", event => {
    event.preventDefault();
    const name = playlistName.value.trim().replace(/\s+/g, " ").slice(0, 40);

    if (!name) { formMessage("Give your playlist a name first.", true); playlistName.focus(); return; }
    if (state.playlists.some(p => p.name.toLowerCase() === name.toLowerCase())) {
      formMessage(`You already have a playlist called “${name}”.`, true);
      playlistName.focus();
      return;
    }

    const playlist = { id: uid(), name, songs: [] };
    const song = cur();
    const addCurrent = song && $("#playlistAddCurrent").checked;
    if (addCurrent) playlist.songs.push(song.id);

    state.playlists.push(playlist);
    persist();
    playlistName.value = "";
    formMessage(addCurrent ? `“${name}” created with ${song.title}.` : `“${name}” created. Use + on any song to fill it.`);
    renderHomePlaylists();
    updateCounts();
  });

  playlistName.addEventListener("input", () => formMessage(""));

  /* ---------- "add to playlist" menu (in-app, no browser prompts) ---------- */
  let picker = null;
  let pickerAnchor = null;

  function closePicker(restoreFocus = false) {
    if (!picker) return;
    picker.remove();
    picker = null;
    document.removeEventListener("pointerdown", onPickerOutside, true);
    window.removeEventListener("resize", closePicker);
    if (restoreFocus && pickerAnchor) pickerAnchor.focus({ preventScroll: true });
    pickerAnchor = null;
  }
  function onPickerOutside(event) {
    if (picker && !picker.contains(event.target) && !pickerAnchor.contains(event.target)) closePicker();
  }

  function openPicker(songId, anchor) {
    closePicker();
    pickerAnchor = anchor;
    const song = songById.get(songId);

    const build = () => {
      const body = state.playlists.length
        ? state.playlists.map(pl => {
            const has = pl.songs.includes(songId);
            return h("button", { class: "picker-item", type: "button", role: "menuitemcheckbox", "aria-checked": String(has), dataset: { pl: pl.id } },
              icon(has ? "fa-solid fa-square-check" : "fa-regular fa-square"),
              h("span", {}, pl.name))
          })
        : [h("p", { class: "picker-empty" }, "No playlists yet.")];

      picker.replaceChildren(
        h("div", { class: "picker-head" }, "Add to playlist"),
        ...body,
        h("button", { class: "picker-item picker-new", type: "button", dataset: { newpl: "1" } }, icon("fa-solid fa-plus"), h("span", {}, "New playlist on Home"))
      );
    };

    picker = h("div", { class: "picker", role: "menu", "aria-label": `Add ${song.title} to a playlist` });
    build();
    document.body.append(picker);

    picker.addEventListener("click", event => {
      const item = event.target.closest(".picker-item");
      if (!item) return;
      if (item.dataset.newpl) { closePicker(); closeNowPlayingDrawer(); go("create-playlist"); return; }
      const pl = state.playlists.find(p => p.id === item.dataset.pl);
      if (!pl) return;
      if (pl.songs.includes(songId)) {
        pl.songs = pl.songs.filter(id => id !== songId);
        toast(`Removed from “${pl.name}”.`);
      } else {
        pl.songs.push(songId);
        toast(`Added to “${pl.name}”.`);
      }
      persist();
      build();
      renderHomePlaylists();
      if (state.view === "playlists") renderPlaylists();
    });

    const rect = anchor.getBoundingClientRect();
    const width = picker.offsetWidth;
    const height = picker.offsetHeight;
    let left = Math.min(Math.max(8, rect.right - width), window.innerWidth - width - 8);
    let top = rect.bottom + 8;
    if (top + height > window.innerHeight - 8) top = Math.max(8, rect.top - height - 8);
    picker.style.left = `${left}px`;
    picker.style.top = `${top}px`;

    document.addEventListener("pointerdown", onPickerOutside, true);
    window.addEventListener("resize", closePicker);
    $(".picker-item", picker).focus({ preventScroll: true });
  }

  /* =========================================
     PLAYBACK
  ========================================= */
  function playSong(index, ids) {
    if (index < 0 || index >= songs.length) return;
    const song = songs[index];

    state.queue = ids && ids.includes(song.id) ? ids.slice() : songs.map(s => s.id);
    state.index = index;

    audio.src = song.audio;
    audio.loop = state.repeat === "one";

    state.recent = [song.id, ...state.recent.filter(id => id !== song.id)].slice(0, 20);
    persist();

    updatePlayerBar();
    renderNowPlaying();
    renderHomePlaylistsIfVisible();
    syncPlaying();
    syncLikes();
    updateCounts();
    updateMediaSession(song);
    if (state.view === "recent") renderRecent();

    const attempt = audio.play();
    if (attempt && attempt.catch) {
      attempt.catch(error => {
        if (error.name === "AbortError") return;           // another song was chosen quickly
        toast(`Press play to start “${song.title}”.`);
      });
    }
    broadcast();
  }

  function renderHomePlaylistsIfVisible() {
    $("#playlistAddWrap").hidden = !cur();
  }

  function togglePlay() {
    if (!cur()) { toast("Choose a song first."); pulseExplore(); return; }
    if (audio.paused) {
      audio.play().catch(error => { if (error.name !== "AbortError") toast("Couldn't play this song."); });
    } else {
      audio.pause();
    }
  }

  function pulseExplore() {
    if (state.view !== "home") { go("explore"); return; }
    revealResults();
  }

  function step(direction, auto = false) {
    const song = cur();
    if (!song) return;

    let queue = state.queue.length ? state.queue : songs.map(s => s.id);
    let pos = queue.indexOf(song.id);
    if (pos === -1) { queue = songs.map(s => s.id); pos = queue.indexOf(song.id); }

    let next;
    if (state.shuffle && queue.length > 1) {
      do { next = Math.floor(Math.random() * queue.length); } while (next === pos);
    } else {
      next = pos + direction;
      if (next >= queue.length) {
        if (state.repeat === "all" || !auto) next = 0;
        else { audio.pause(); audio.currentTime = 0; return; }   // end of the list
      }
      if (next < 0) next = queue.length - 1;
    }
    playSong(songById.get(queue[next]).idx, queue);
  }

  function previous() {
    if (!cur()) return;
    if (audio.currentTime > 3) { audio.currentTime = 0; return; }
    step(-1);
  }

  function seekTo(time) {
    if (!Number.isFinite(time) || !Number.isFinite(audio.duration)) return;
    audio.currentTime = Math.min(Math.max(0, time), audio.duration);
  }

  playBtn.addEventListener("click", togglePlay);
  nextBtn.addEventListener("click", () => (cur() ? step(1) : togglePlay()));
  prevBtn.addEventListener("click", () => (cur() ? previous() : togglePlay()));

  shuffleBtn.addEventListener("click", () => {
    state.shuffle = !state.shuffle;
    savePrefs();
    syncModes();
    toast(state.shuffle ? "Shuffle on" : "Shuffle off");
  });

  repeatBtn.addEventListener("click", () => {
    state.repeat = state.repeat === "off" ? "all" : state.repeat === "all" ? "one" : "off";
    audio.loop = state.repeat === "one";
    savePrefs();
    syncModes();
    toast({ off: "Repeat off", all: "Repeat all", one: "Repeat this song" }[state.repeat]);
  });

  function syncModes() {
    shuffleBtn.classList.toggle("active", state.shuffle);
    shuffleBtn.setAttribute("aria-pressed", String(state.shuffle));
    repeatBtn.classList.toggle("active", state.repeat !== "off");
    repeatBtn.dataset.repeat = state.repeat;
    repeatBtn.setAttribute("aria-pressed", String(state.repeat !== "off"));
    repeatBtn.setAttribute("aria-label", `Repeat: ${state.repeat}`);
    broadcast();
  }

  /* ---------- likes ---------- */
  function toggleLike(id) {
    if (!id || !validId(id)) { toast("Choose a song first."); return; }
    if (state.liked.has(id)) state.liked.delete(id);
    else state.liked.add(id);
    persist();
    syncLikes();
    updateCounts();
    broadcast();
  }

  function syncLikes(skipView = false) {
    $$(".like-btn").forEach(btn => {
      const id = btn.dataset.id;
      const on = !!id && state.liked.has(id);
      btn.classList.toggle("liked", on);
      btn.setAttribute("aria-pressed", String(on));
      btn.replaceChildren(icon(on ? "fa-solid fa-heart" : "fa-regular fa-heart"));
    });
    if (!skipView && state.view === "liked") renderLiked();
  }

  /* ---------- keep every play button / row in step ---------- */
  function syncPlaying() {
    const song = cur();
    const playing = !audio.paused && !audio.ended;

    $$(".song-row").forEach(row => {
      const isCurrent = !!song && row.dataset.id === song.id;
      const isPlaying = isCurrent && playing;
      row.classList.toggle("active", isCurrent);
      row.classList.toggle("is-playing", isPlaying);

      const btn = $(".row-play", row);
      if (btn) {
        btn.replaceChildren(icon(isPlaying ? "fa-solid fa-pause" : "fa-solid fa-play"), h("span", {}, isPlaying ? "PAUSE" : "PLAY"));
        btn.setAttribute("aria-label", `${isPlaying ? "Pause" : "Play"} ${row.dataset.title}`);
      }
    });

    playBtn.replaceChildren(icon(playing ? "fa-solid fa-pause" : "fa-solid fa-play"));
    playBtn.setAttribute("aria-label", playing ? "Pause" : "Play");
    document.body.classList.toggle("is-playing", playing);
  }

  function updatePlayerBar() {
    const song = cur();
    progressBar.value = 0;
    currentTimeText.textContent = "0:00";
    durationText.textContent = "0:00";

    for (const btn of [likeBtn, $("#npLike")]) btn.dataset.id = song ? song.id : "";

    if (!song) {
      playerImg.hidden = true;
      playerIcon.hidden = false;
      playerTitle.textContent = "Choose a song";
      playerArtist.textContent = "Musicify";
      return;
    }
    playerImg.hidden = false;
    playerIcon.hidden = true;
    setImage(playerImg, song.image);
    playerImg.alt = `${song.title} cover`;
    playerTitle.textContent = song.title;
    playerArtist.textContent = song.artist;
    document.title = `${song.title} • ${song.artist}`;
  }

  /* ---------- audio events ---------- */
  audio.addEventListener("play", () => { syncPlaying(); broadcast(); });
  audio.addEventListener("pause", () => { syncPlaying(); broadcast(); });

  audio.addEventListener("loadedmetadata", () => {
    const song = cur();
    durationText.textContent = formatTime(audio.duration);
    if (song && Number.isFinite(audio.duration)) {
      song.duration = audio.duration;
      $$(`[data-dur="${song.id}"]`).forEach(el => { el.textContent = formatTime(audio.duration); });
    }
    broadcast();
  });

  let scrubbing = false;
  audio.addEventListener("timeupdate", () => {
    if (!Number.isFinite(audio.duration) || audio.duration === 0) return;
    if (!scrubbing) progressBar.value = Math.round((audio.currentTime / audio.duration) * 1000);
    currentTimeText.textContent = formatTime(audio.currentTime);
    npLyrics.setTime(audio.currentTime);
    broadcast();
  });

  audio.addEventListener("ended", () => step(1, true));
  audio.addEventListener("error", () => {
    const song = cur();
    if (song) toast(`Couldn't load “${song.title}”. Check that its audio file is in the audio folder.`);
  });

  progressBar.addEventListener("pointerdown", () => { scrubbing = true; });
  progressBar.addEventListener("pointerup", () => { scrubbing = false; });
  progressBar.addEventListener("input", () => {
    if (!Number.isFinite(audio.duration)) return;
    seekTo((Number(progressBar.value) / 1000) * audio.duration);
    currentTimeText.textContent = formatTime(audio.currentTime);
    npLyrics.setTime(audio.currentTime, { force: true });
  });

  /* ---------- volume ---------- */
  audio.volume = Math.min(1, Math.max(0, Number(prefs.volume)));
  volumeBar.value = String(audio.volume);

  function syncVolumeIcon() {
    const level = audio.muted || audio.volume === 0 ? "fa-volume-xmark" : audio.volume < 0.4 ? "fa-volume-low" : "fa-volume-high";
    muteBtn.replaceChildren(icon(`fa-solid ${level}`));
    muteBtn.setAttribute("aria-label", audio.muted ? "Unmute" : "Mute");
  }
  volumeBar.addEventListener("input", () => {
    audio.volume = Number(volumeBar.value);
    audio.muted = false;
    savePrefs();
    syncVolumeIcon();
  });
  muteBtn.addEventListener("click", () => { audio.muted = !audio.muted; syncVolumeIcon(); });

  /* ---------- real song lengths in the list ---------- */
  function loadDurations() {
    songs.forEach(song => {
      const probe = new Audio();
      probe.preload = "metadata";
      probe.addEventListener("loadedmetadata", () => {
        if (Number.isFinite(probe.duration)) {
          song.duration = probe.duration;
          $$(`[data-dur="${song.id}"]`).forEach(el => { el.textContent = formatTime(probe.duration); });
        }
        probe.removeAttribute("src");
      }, { once: true });
      probe.src = song.audio;
    });
  }

  /* ---------- media keys / lock screen ---------- */
  function updateMediaSession(song) {
    if (!("mediaSession" in navigator) || typeof MediaMetadata === "undefined") return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: song.title,
        artist: song.artist,
        artwork: [{ src: new URL(encodeURI(song.image), location.href).href, sizes: "512x512" }]
      });
    } catch { /* not supported */ }
  }
  if ("mediaSession" in navigator) {
    const set = (name, fn) => { try { navigator.mediaSession.setActionHandler(name, fn); } catch { /* unsupported */ } };
    set("play", togglePlay);
    set("pause", togglePlay);
    set("previoustrack", previous);
    set("nexttrack", () => step(1));
    set("seekto", d => seekTo(d.seekTime));
  }

  /* =========================================
     NOW PLAYING (right side): profile → lyrics → artist
  ========================================= */
  const npLyrics = new LyricsView($("#npLyrics"), { onSeek: time => seekTo(time) });
  npLyrics.clear("Lyrics appear here once you choose a song.");

  function renderNowPlaying() {
    const song = cur();
    $("#npEmpty").hidden = !!song;
    $("#npContent").hidden = !song;
    if (!song) return;

    nowPlaying.scrollTop = 0;
    const info = artistInfo(song);
    setImage($("#npCover"), song.image);
    $("#npCover").alt = `${song.title} cover`;
    $("#npTitle").textContent = song.title;
    $("#npArtist").textContent = song.artist;

    npLyrics.setSong(song);
    npLyrics.setTime(0, { force: true });
    $("#npLyrics").scrollTop = 0;

    setImage($("#npArtistImg"), song.image);
    $("#npArtistImg").alt = info.name;
    $("#npArtistName").textContent = info.name;
    $("#npArtistBio").textContent = info.bio;
  }

  $("#npLyricsExpand").addEventListener("click", e => openWindow("lyrics", e.currentTarget));
  $("#npArtistCard").addEventListener("click", e => openWindow("artist", e.currentTarget));
  $("#lyricsButton").addEventListener("click", e => openWindow("lyrics", e.currentTarget));
  $("#zoomButton").addEventListener("click", e => openWindow("zoom", e.currentTarget));
  $("#npZoom").addEventListener("click", e => openWindow("zoom", e.currentTarget));

  /* =========================================
     POP-UP WINDOWS (lyrics.html, artist.html, zoom.html)
  ========================================= */
  const WINDOW_PAGES = { lyrics: "lyrics.html", artist: "artist.html", zoom: "zoom.html" };
  const WINDOW_LABELS = { lyrics: "Lyrics", artist: "Artist profile", zoom: "Zoom view" };
  let windowReturnFocus = null;
  let windowHideTimer = null;

  function openWindow(name, trigger) {
    if (!cur()) { toast("Choose a song first."); return; }
    if (!WINDOW_PAGES[name]) return;
    closePicker();

    clearTimeout(windowHideTimer);
    if (overlay.hidden) windowReturnFocus = trigger || document.activeElement;

    overlay.dataset.window = name;
    $("#windowFrameWrap").setAttribute("aria-label", WINDOW_LABELS[name]);
    frame.title = WINDOW_LABELS[name];
    frame.src = WINDOW_PAGES[name];

    overlay.hidden = false;
    requestAnimationFrame(() => overlay.classList.add("show"));
    document.body.classList.add("modal-open");
  }

  function closeWindow() {
    if (overlay.hidden) return;
    overlay.classList.remove("show");
    document.body.classList.remove("modal-open");
    windowHideTimer = setTimeout(() => {
      overlay.hidden = true;
      frame.src = "about:blank";
    }, 200);
    if (windowReturnFocus && windowReturnFocus.focus) windowReturnFocus.focus({ preventScroll: true });
  }

  overlay.addEventListener("pointerdown", event => { if (event.target === overlay) closeWindow(); });

  function windowState() {
    const song = cur();
    return {
      songId: song ? song.id : null,
      time: audio.currentTime || 0,
      duration: Number.isFinite(audio.duration) ? audio.duration : 0,
      playing: !audio.paused && !audio.ended,
      liked: song ? state.liked.has(song.id) : false,
      shuffle: state.shuffle,
      repeat: state.repeat
    };
  }

  function broadcast() {
    if (overlay.hidden || !frame.contentWindow) return;
    frame.contentWindow.postMessage({ musicify: "host", cmd: "state", state: windowState() }, "*");
  }

  window.addEventListener("message", event => {
    if (event.source !== frame.contentWindow) return;           // only our own window
    const msg = event.data;
    if (!msg || msg.musicify !== "child") return;

    switch (msg.cmd) {
      case "ready": broadcast(); break;
      case "close": closeWindow(); break;
      case "toggle": togglePlay(); break;
      case "next": step(1); break;
      case "prev": previous(); break;
      case "like": if (cur()) toggleLike(cur().id); break;
      case "seek": if (typeof msg.time === "number") { seekTo(msg.time); broadcast(); } break;
      case "open": if (typeof msg.name === "string") openWindow(msg.name); break;
      case "play": {
        const song = typeof msg.id === "string" ? songById.get(msg.id) : null;
        if (!song) break;
        if (cur() && cur().id === song.id) togglePlay();
        else playSong(song.idx, songs.map(s => s.id));
        break;
      }
      default: break;
    }
  });

  /* =========================================
     CLICKS ON ROWS, PLAYLISTS AND OTHER data-action BUTTONS
  ========================================= */
  document.addEventListener("click", event => {
    const nav = event.target.closest("[data-nav]");
    if (nav) {
      event.preventDefault();
      closeMenu(false);
      go(nav.dataset.nav);
      return;
    }

    const btn = event.target.closest("[data-action]");
    if (btn) { handleAction(btn); return; }

    // Clicking the empty part of a row plays it
    const row = event.target.closest(".song-row");
    if (row && !event.target.closest("a, button, input")) playFromRow(row);
  });

  function playFromRow(row) {
    const song = songById.get(row.dataset.id);
    if (!song) return;
    if (cur() && cur().id === song.id) togglePlay();
    else playSong(song.idx, contextIds(row.dataset.ctx));
  }

  let deleteTimer = null;

  function handleAction(btn) {
    const row = btn.closest(".song-row");
    const action = btn.dataset.action;
    const id = btn.dataset.id || (row && row.dataset.id) || (cur() && cur().id) || "";

    switch (action) {
      case "play":
        if (row) playFromRow(row);
        break;

      case "zoom": {
        const song = songById.get(id);
        if (!song) { toast("Choose a song first."); break; }
        if (!cur() || cur().id !== song.id) playSong(song.idx, row ? contextIds(row.dataset.ctx) : undefined);
        openWindow("zoom", btn);
        break;
      }

      case "like": toggleLike(id); break;

      case "add":
        if (!validId(id)) { toast("Choose a song first."); break; }
        openPicker(id, btn);
        break;

      case "remove": {
        const pl = state.playlists.find(p => p.id === btn.dataset.playlist);
        if (!pl || !row) break;
        pl.songs = pl.songs.filter(songId => songId !== row.dataset.id);
        persist();
        renderPlaylists();
        renderHomePlaylists();
        toast(`Removed from “${pl.name}”.`);
        break;
      }

      case "play-playlist": {
        const pl = state.playlists.find(p => p.id === btn.dataset.id);
        if (pl && pl.songs.length) playSong(songById.get(pl.songs[0]).idx, pl.songs.slice());
        break;
      }

      case "delete-playlist": {
        if (!btn.classList.contains("confirm")) {
          btn.classList.add("confirm");
          btn.replaceChildren(icon("fa-regular fa-trash-can"), h("span", {}, " Click again to delete"));
          clearTimeout(deleteTimer);
          deleteTimer = setTimeout(() => renderPlaylists(), 3000);
          break;
        }
        clearTimeout(deleteTimer);
        const pl = state.playlists.find(p => p.id === btn.dataset.id);
        state.playlists = state.playlists.filter(p => p.id !== btn.dataset.id);
        persist();
        renderPlaylists();
        renderHomePlaylists();
        updateCounts();
        if (pl) toast(`Deleted “${pl.name}”.`);
        break;
      }

      case "open-playlist":
        state.focusPlaylist = btn.dataset.id;
        go("playlists");
        break;

      case "nav": go(btn.dataset.target); break;

      case "clear-filters":
        clearSearch();
        state.mood = "all";
        $$(".category-chip").forEach(c => c.classList.toggle("active", c.dataset.category === "all"));
        renderExplore();
        break;

      default: break;
    }
  }

  /* =========================================
     KEYBOARD
  ========================================= */
  const isTyping = el =>
    el && (["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName) || el.isContentEditable);

  document.addEventListener("keydown", event => {
    const key = event.key;

    if ((event.ctrlKey || event.metaKey) && key.toLowerCase() === "k") {
      event.preventDefault();
      searchInput.focus();
      searchInput.select();
      return;
    }

    if (key === "Escape") {
      if (picker) { closePicker(true); return; }
      if (!overlay.hidden) { closeWindow(); return; }
      if (sidebar.classList.contains("open")) { closeMenu(); return; }
      if (document.body.classList.contains("np-open")) { closeNowPlayingDrawer(); return; }
      if (document.activeElement === searchInput && searchInput.value) { clearSearch(); }
      return;
    }

    if (isTyping(document.activeElement) || event.ctrlKey || event.metaKey || event.altKey) return;

    if (key === "/") { event.preventDefault(); searchInput.focus(); return; }
    if (event.code === "Space" && document.activeElement.tagName !== "BUTTON" && document.activeElement.tagName !== "A") {
      event.preventDefault();
      togglePlay();
    } else if (key === "ArrowRight" && cur()) { seekTo(audio.currentTime + 5); }
    else if (key === "ArrowLeft" && cur()) { seekTo(audio.currentTime - 5); }
  });

  $("#searchShortcut").textContent = /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘ K" : "Ctrl K";

  /* =========================================
     START
  ========================================= */
  syncModes();
  syncVolumeIcon();
  updatePlayerBar();       // no song is selected — the listener chooses
  renderNowPlaying();
  updateCounts();
  route();
  loadDurations();
})();
