/* Lyrics window — large, synced lyrics in the centre of the screen */
"use strict";

const winLyrics = document.getElementById("winLyrics");
const winCover = document.getElementById("winCover");
const winTitle = document.getElementById("winTitle");
const winArtist = document.getElementById("winArtist");

const view = new LyricsView(winLyrics, {
  onSeek: time => Bridge.post("seek", { time })
});
view.clear("Choose a song to see its lyrics.");

Bridge.wireExit(document.getElementById("exitBtn"));
Bridge.mountControls(document.getElementById("winControls"));

let shownId = null;
Bridge.onState(state => {
  const song = Bridge.songFromState(state);
  if (!song) {
    shownId = null;
    winCover.hidden = true;
    winTitle.textContent = "Choose a song";
    winArtist.textContent = "";
    view.clear("Choose a song to see its lyrics.");
    return;
  }
  if (song.id !== shownId) {
    shownId = song.id;
    winCover.hidden = false;
    setImage(winCover, song.image);
    winCover.alt = `${song.title} cover`;
    winTitle.textContent = song.title;
    winArtist.textContent = song.artist;
    view.setSong(song);
    view.setTime(state.time, { force: true });
    return;
  }
  view.setTime(state.time);
});
