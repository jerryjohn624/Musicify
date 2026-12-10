/* =========================================
   MUSICIFY — SHARED HELPERS
   Loaded by index.html and every pop-up window
   (lyrics.html, artist.html, zoom.html).
========================================= */
"use strict";

const songById = new Map(songs.map(song => [song.id, song]));

/* ---------- tiny DOM helper ---------- */
function h(tag, props = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(props || {})) {
    if (value === false || value == null) continue;
    if (key === "class") el.className = value;
    else if (key === "dataset") Object.assign(el.dataset, value);
    else if (key.startsWith("on") && typeof value === "function") el.addEventListener(key.slice(2).toLowerCase(), value);
    else if (value === true) el.setAttribute(key, "");
    else el.setAttribute(key, value);
  }
  for (const kid of kids.flat()) {
    if (kid == null || kid === false) continue;
    el.append(kid.nodeType ? kid : document.createTextNode(kid));
  }
  return el;
}

function icon(classes) {
  const i = document.createElement("i");
  i.className = classes;
  i.setAttribute("aria-hidden", "true");
  return i;
}

/* ---------- formatting ---------- */
function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

function capitalize(text) {
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : "";
}

/* ---------- images (with a pink placeholder if a file is missing) ---------- */
const PLACEHOLDER_IMAGE =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300">' +
    '<rect width="100%" height="100%" fill="#351525"/>' +
    '<text x="50%" y="58%" font-size="110" text-anchor="middle" fill="#f8c8dc">♫</text></svg>'
  );

function setImage(element, path) {
  element.onerror = function () {
    this.onerror = null;
    this.src = PLACEHOLDER_IMAGE;
  };
  element.src = encodeURI(path);
}

/* ---------- artist info + social links ---------- */
function artistInfo(song) {
  const primary = song.primaryArtist;
  const q = encodeURIComponent(primary);
  const custom = artistProfiles[song.artist] || artistProfiles[primary] || {};
  return {
    name: song.artist,
    primary,
    bio: artistBios[song.artist] || "Explore this artist's music, releases, and performances.",
    links: [
      { label: "Facebook", icon: "fa-brands fa-facebook", url: custom.facebook || `https://www.facebook.com/search/top?q=${q}` },
      { label: "Instagram", icon: "fa-brands fa-instagram", url: custom.instagram || `https://www.google.com/search?q=${q}+instagram` },
      { label: "Spotify", icon: "fa-brands fa-spotify", url: custom.spotify || `https://open.spotify.com/search/${q}` }
    ]
  };
}

/* =========================================
   LYRICS VIEW
   Renders synced lyrics into a container.
   - only touches the DOM when the active line changes
   - scrolls inside its own box (never scrolls the page)
   - pauses auto-scroll for a moment if the listener scrolls by hand
   - clicking a line seeks the song to that line
========================================= */
class LyricsView {
  constructor(container, { onSeek = null, timestamps = true } = {}) {
    this.box = container;
    this.onSeek = onSeek;
    this.timestamps = timestamps;
    this.lines = [];
    this.els = [];
    this.active = -2;
    this.userScrolledAt = 0;
    this.song = null;

    const pause = () => { this.userScrolledAt = Date.now(); };
    this.box.addEventListener("wheel", pause, { passive: true });
    this.box.addEventListener("touchmove", pause, { passive: true });
  }

  clear(message, iconClass = "fa-solid fa-music") {
    this.song = null;
    this.lines = [];
    this.els = [];
    this.active = -2;
    this.box.replaceChildren(
      h("p", { class: "lyrics-placeholder" }, icon(iconClass), " ", message)
    );
  }

  setSong(song) {
    if (this.song === song) return;
    this.song = song;
    this.active = -2;
    this.box.scrollTop = 0;

    if (!song || !song.lyrics || !song.lyrics.length) {
      this.lines = [];
      this.els = [];
      this.box.replaceChildren(
        h("p", { class: "lyrics-placeholder" }, icon("fa-solid fa-music"), " Lyrics haven't been added yet.")
      );
      return;
    }

    this.lines = song.lyrics;
    this.els = song.lyrics.map((line, i) => {
      const p = h("p", { class: "lyric-line", dataset: { index: i } },
        this.timestamps ? h("span", { class: "lyric-timestamp" }, formatTime(line.time)) : null,
        h("span", { class: "lyric-text" }, line.text)
      );
      if (this.onSeek) {
        p.tabIndex = 0;
        p.setAttribute("role", "button");
        p.title = "Jump to this line";
        p.addEventListener("click", () => this.onSeek(line.time));
        p.addEventListener("keydown", e => {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); this.onSeek(line.time); }
        });
      }
      return p;
    });
    this.box.replaceChildren(...this.els);
  }

  /* last line whose time <= t (binary search) */
  indexAt(t) {
    let lo = 0, hi = this.lines.length - 1, found = -1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (this.lines[mid].time <= t) { found = mid; lo = mid + 1; } else { hi = mid - 1; }
    }
    return found;
  }

  setTime(t, { force = false } = {}) {
    if (!this.els.length) return;
    const next = this.indexAt(t);
    if (next === this.active && !force) return;
    this.active = next;

    this.els.forEach((el, i) => {
      el.classList.toggle("active", i === next);
      el.classList.toggle("passed", i < next);
    });

    if (next < 0) return;
    if (Date.now() - this.userScrolledAt < 2500) return;

    const el = this.els[next];
    const target = el.offsetTop - this.box.clientHeight / 2 + el.offsetHeight / 2;
    this.box.scrollTo({ top: Math.max(0, target), behavior: "smooth" });
  }
}
