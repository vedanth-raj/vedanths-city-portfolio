/* ==========================================================================
   "TRY PLUTO" · the glowing side tab + hero chip that point visitors to
   Pluto, Vedanth's newest creation: a free voice assistant for Windows
   (pluto.vedanthraj.dev). Opens in a new tab so the portfolio stays put.
   (The old game mode, city.html, still exists but is no longer promoted.)
   ========================================================================== */

export const PLUTO_URL = 'https://pluto.vedanthraj.dev';

// Pluto's mark: a soft gradient orb with a small sound wave
const ORB = '<svg viewBox="0 0 24 24" aria-hidden="true"><defs><radialGradient id="pl-orb" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#ffd2a8"/><stop offset=".45" stop-color="#b48cff"/><stop offset="1" stop-color="#4f7bff"/></radialGradient></defs><circle cx="12" cy="12" r="10" fill="url(#pl-orb)"/><path d="M8 12v0M10 10.2v3.6M12 8.6v6.8M14 10.2v3.6M16 12v0" stroke="#fff" stroke-width="1.6" stroke-linecap="round" fill="none"/></svg>';

export function initPortal() {
  const btn = document.createElement('a');
  btn.href = PLUTO_URL;
  btn.target = '_blank';
  btn.rel = 'noopener';
  btn.className = 'world-btn';
  btn.setAttribute('aria-label', 'Try Pluto, my new creation: a free voice assistant for Windows (opens in a new tab)');
  btn.innerHTML = `<span class="wb-ring" aria-hidden="true"></span><span class="wb-icon">${ORB}</span><span class="wb-text"><small>New · my creation</small><b>Try Pluto</b></span><span class="wb-spark" aria-hidden="true"></span>`;
  document.body.appendChild(btn);

  // a hint in the hero too, so nobody misses it
  const avail = document.querySelector('.hero-left .avail');
  if (avail) {
    const chip = document.createElement('a');
    chip.href = PLUTO_URL;
    chip.target = '_blank';
    chip.rel = 'noopener';
    chip.className = 'world-chip';
    chip.innerHTML = `${ORB}<span>Try <b>Pluto</b>, my new creation: an AI voice assistant</span><em>→</em>`;
    avail.after(chip);
  }
}
