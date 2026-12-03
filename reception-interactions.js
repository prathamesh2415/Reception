/**
 * Theme-specific interactive flourishes (clapperboard snap, DJ turntable spin toggle).
 * Safe no-op on pages that do not render those controls.
 */
const CLAPPER_ID = 'clapperBtn';
const CLAPPER_STATUS_ID = 'clapperStatus';
const DECK_BTN_ID = 'deckToggleBtn';
const DECK_STAGE_ID = 'djDeck';

function initClapperboard() {
  const btn = document.getElementById(CLAPPER_ID);
  const status = document.getElementById(CLAPPER_STATUS_ID);
  if (!btn) {
    return;
  }

  let takeCount = 1;
  btn.addEventListener('click', () => {
    btn.classList.remove('snapped');
    void btn.offsetWidth;
    btn.classList.add('snapped');
    takeCount += 1;
    if (status) {
      status.textContent = 'ACTION! · TAKE ' + takeCount + ' ROLLING';
    }
  });
}

function initTurntableToggle() {
  const btn = document.getElementById(DECK_BTN_ID);
  const deck = document.getElementById(DECK_STAGE_ID);
  if (!btn || !deck) {
    return;
  }

  btn.addEventListener('click', () => {
    const partyOn = deck.classList.toggle('party-mode');
    btn.setAttribute('aria-pressed', String(partyOn));
    btn.textContent = partyOn ? 'Party Mode: ON (Tap to Chill)' : 'Drop the Beat';
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initClapperboard();
  initTurntableToggle();
});
