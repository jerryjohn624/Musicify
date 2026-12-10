/* Zoom window — artist profile on the left, synced lyrics in the centre */
"use strict";

const zoomImage = document.getElementById("zoomImage");
const zoomArtist = document.getElementById("zoomArtist");
const zoomBio = document.getElementById("zoomBio");
const zoomTitle = document.getElementById("zoomTitle");

const zoomView = new LyricsView(document.getElementById("zoomLyrics"), {
  onSeek: time => Bridge.post("seek", { time })
});
zoomView.clear("Choose a song to see its lyrics.");

Bridge.wireExit(document.getElementById("exitBtn"));
Bridge.mountControls(document.getElementById("winControls"));
document.getElementById("zoomArtistCard").addEventListener("click", () => Bridge.post("open", { name: "artist" }));

let shownId = null;
Bridge.onState(state => {
  const song = Bridge.songFromState(state);
  if (!song) {
    shownId = null;
    zoomTitle.textContent = "Choose a song";
    zoomArtist.textContent = "—";
    zoomBio.textContent = "";
    zoomView.clear("Choose a song to see its lyrics.");
    return;
  }
  if (song.id !== shownId) {
    shownId = song.id;
    const info = artistInfo(song);
    setImage(zoomImage, song.image);
    zoomImage.alt = info.name;
    zoomArtist.textContent = info.name;
    zoomBio.textContent = info.bio;
    zoomTitle.textContent = song.title;
    zoomView.setSong(song);
    zoomView.setTime(state.time, { force: true });
    return;
  }
  zoomView.setTime(state.time);
});
