/* Artist window — profile, description and links (Facebook / Instagram / Spotify) */
"use strict";

const artistImage = document.getElementById("artistImage");
const artistName = document.getElementById("artistName");
const artistBio = document.getElementById("artistBio");
const artistLinks = document.getElementById("artistLinks");
const artistSongs = document.getElementById("artistSongs");

Bridge.wireExit(document.getElementById("exitBtn"));
Bridge.mountControls(document.getElementById("winControls"));

let shownId = null;

function renderSongs(song, info) {
  const same = songs.filter(s => s.primaryArtist === info.primary);
  artistSongs.replaceChildren(
    ...same.map(s => {
      const btn = h("button", { class: "artist-song", type: "button", dataset: { id: s.id } },
        h("img", { alt: "" }),
        h("span", { class: "artist-song-text" },
          h("strong", {}, s.title),
          h("span", {}, s.artist)
        ),
        icon("fa-solid fa-play")
      );
      setImage(btn.querySelector("img"), s.image);
      btn.addEventListener("click", () => Bridge.post("play", { id: s.id }));
      return btn;
    })
  );
}

function markPlaying(state) {
  artistSongs.querySelectorAll(".artist-song").forEach(btn => {
    const on = btn.dataset.id === state.songId;
    btn.classList.toggle("active", on);
    const i = btn.querySelector("i");
    i.className = on && state.playing ? "fa-solid fa-pause" : "fa-solid fa-play";
  });
}

Bridge.onState(state => {
  const song = Bridge.songFromState(state);
  if (!song) {
    artistName.textContent = "Choose a song";
    artistBio.textContent = "Play a song to see its artist here.";
    return;
  }
  if (song.id !== shownId) {
    shownId = song.id;
    const info = artistInfo(song);
    setImage(artistImage, song.image);
    artistImage.alt = info.name;
    artistName.textContent = info.name;
    artistBio.textContent = info.bio;

    artistLinks.replaceChildren(
      ...info.links.map(link =>
        h("a", {
          class: "social-btn",
          href: link.url,
          target: "_blank",
          rel: "noopener noreferrer",
          "aria-label": `${info.primary} on ${link.label} (opens in a new tab)`
        }, icon(link.icon), " ", link.label)
      )
    );
    renderSongs(song, info);
  }
  markPlaying(state);
});
