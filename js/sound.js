// One voice at a time keeps quick gestures from stacking loud tones.
const desktopSound = (() => {
  const player = new Audio();
  const base = new URL('assets/sounds/', document.baseURI);
  const key = 'francis-os-muted';
  let muted = false;
  try { muted = localStorage.getItem(key) === 'true'; } catch { /* Storage is optional offline. */ }
  player.preload = 'auto';
  player.src = new URL('startup.wav', base).href;
  const buttons = document.querySelectorAll('[data-sound-toggle]');

  function stop() {
    player.pause();
    player.currentTime = 0;
  }
  function play(name) {
    if (muted) return;
    const url = new URL(name + '.wav', base).href;
    if (player.src !== url) player.src = url;
    else player.currentTime = 0;
    // Playback may be unavailable in a muted browser or an embedded preview.
    player.play().catch(() => {});
  }
  function reflect() {
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(!muted));
      button.title = muted ? 'Turn sound on' : 'Mute sound';
      button.querySelector('.sound-state').textContent = muted ? 'Off' : 'On';
    }
  }
  function toggle() {
    muted = !muted;
    try { localStorage.setItem(key, String(muted)); } catch { /* In-memory setting still works. */ }
    reflect();
    if (muted) stop();
    else play('select');
  }
  for (const button of buttons) button.addEventListener('click', toggle);
  reflect();
  return {play, stop, toggle, get muted() { return muted; }};
})();
