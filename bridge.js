/* =========================================
   MUSICIFY — WINDOW BRIDGE
   Pop-up windows (lyrics / artist / zoom) run in their own HTML page
   inside the main app. The music keeps playing in the main page, so
   the windows talk to it with postMessage. That means:
   - nothing reloads when a window opens or closes
   - everything stays in sync (time, play/pause, like)
   - it also works when you open index.html straight from a folder
========================================= */
"use strict";

const Bridge = (() => {
  const inFrame = window.parent !== window;

  // These pages are only meant to be opened from inside Musicify.
  if (!inFrame) {
    location.replace("index.html");
  }

  let state = null;
  const subscribers = [];

  function post(cmd, payload = {}) {
    if (!inFrame) return;
    window.parent.postMessage({ musicify: "child", cmd, ...payload }, "*");
  }

  window.addEventListener("message", event => {
    if (event.source !== window.parent) return;
    const msg = event.data;
    if (!msg || msg.musicify !== "host" || msg.cmd !== "state") return;
    state = msg.state;
    subscribers.forEach(fn => fn(state));
  });

  function onState(fn) {
    subscribers.push(fn);
    if (state) fn(state);
  }

  function songFromState(s) {
    return s && s.songId ? songById.get(s.songId) || null : null;
  }

  /* Exit button + Esc key (every window has both) */
  function wireExit(button) {
    button.addEventListener("click", () => post("close"));
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") post("close");
    });
    button.focus({ preventScroll: true });
  }

  /* Mini player controls shared by all windows */
  function mountControls(root) {
    const likeBtn = h("button", { class: "ctl-btn", "aria-label": "Like song", type: "button" }, icon("fa-regular fa-heart"));
    const prevBtn = h("button", { class: "ctl-btn", "aria-label": "Previous song", type: "button" }, icon("fa-solid fa-backward-step"));
    const playBtn = h("button", { class: "ctl-btn ctl-play", "aria-label": "Play", type: "button" }, icon("fa-solid fa-play"));
    const nextBtn = h("button", { class: "ctl-btn", "aria-label": "Next song", type: "button" }, icon("fa-solid fa-forward-step"));
    const cur = h("span", {}, "0:00");
    const dur = h("span", {}, "0:00");
    const bar = h("input", { type: "range", min: "0", max: "1000", value: "0", "aria-label": "Song progress" });

    let scrubbing = false;
    bar.addEventListener("pointerdown", () => { scrubbing = true; });
    bar.addEventListener("pointerup", () => { scrubbing = false; });
    bar.addEventListener("input", () => {
      if (state && Number.isFinite(state.duration) && state.duration > 0) {
        post("seek", { time: (Number(bar.value) / 1000) * state.duration });
      }
    });

    likeBtn.addEventListener("click", () => post("like"));
    prevBtn.addEventListener("click", () => post("prev"));
    playBtn.addEventListener("click", () => post("toggle"));
    nextBtn.addEventListener("click", () => post("next"));

    root.append(
      h("div", { class: "control-buttons" }, likeBtn, prevBtn, playBtn, nextBtn),
      h("div", { class: "progress-container" }, cur, bar, dur)
    );

    onState(s => {
      const liked = !!s.liked;
      likeBtn.replaceChildren(icon(liked ? "fa-solid fa-heart" : "fa-regular fa-heart"));
      likeBtn.classList.toggle("liked", liked);
      likeBtn.setAttribute("aria-pressed", String(liked));
      playBtn.replaceChildren(icon(s.playing ? "fa-solid fa-pause" : "fa-solid fa-play"));
      playBtn.setAttribute("aria-label", s.playing ? "Pause" : "Play");
      cur.textContent = formatTime(s.time);
      dur.textContent = formatTime(s.duration);
      if (!scrubbing && s.duration > 0) bar.value = String(Math.round((s.time / s.duration) * 1000));
    });
  }

  document.addEventListener("DOMContentLoaded", () => post("ready"));

  return { inFrame, post, onState, songFromState, wireExit, mountControls, get state() { return state; } };
})();
