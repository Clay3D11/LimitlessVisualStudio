/* Hire card: second pop-up (markup: #hireCard in index.html, styles: assets/css/hirecard.css).
   Opens from any [data-hire-open] (the "Hire" nav link) and once, right after
   the first ad (#popup) is closed. Does not change the first ad's code. */
document.addEventListener('DOMContentLoaded', () => {
  const card = document.getElementById('hireCard');
  if (!card) return;

  const reel = card.querySelector('video');

  function setHireOpen(open) {
    card.classList.toggle('is-open', open);
    if (reel) {
      if (open) reel.play().catch(() => {});
      else reel.pause();
    }
    if (open && typeof setMenuOpen === 'function') setMenuOpen(false); // phone nav menu (script.js)
  }

  // "Hire" nav link (and anything else marked data-hire-open)
  document.querySelectorAll('[data-hire-open]').forEach(el => el.addEventListener('click', event => {
    event.preventDefault();
    setHireOpen(true);
  }));

  // Close: the "x", a click outside the card, Escape, or any button marked data-hire-dismiss
  card.querySelectorAll('.hire-close, [data-hire-dismiss]').forEach(el =>
    el.addEventListener('click', () => setHireOpen(false)));

  card.addEventListener('click', event => {
    if (event.target === card) setHireOpen(false);
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') setHireOpen(false);
  });

  // Show once per visit, shortly after the first ad (#popup) closes
  const firstAd = document.getElementById('popup');
  if (!firstAd) return;
  let shown = false;
  new MutationObserver(() => {
    if (shown || firstAd.classList.contains('is-open')) return;
    shown = true;
    setTimeout(() => {
      // Skip if the visitor already opened another popup
      if (!document.querySelector('.modal.show, .lightbox[open]')) setHireOpen(true);
    }, 700);
  }).observe(firstAd, { attributes: true, attributeFilter: ['class'] });
});
