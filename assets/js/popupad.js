/* Pop up AD for visiting users (markup: #popup in index.html, styles: assets/css/popupad.css) */
document.addEventListener('DOMContentLoaded', () => {
  const popup = document.getElementById('popup');
  const closeBtn = document.getElementById('close');
  if (!popup || !closeBtn) return;

  const setPopupOpen = open => popup.classList.toggle('is-open', open);

  // Show the ad shortly after the page loads, so visitors see the site first
  setTimeout(() => setPopupOpen(true), 1200);

  // Close with the "x", "Maybe later", a click outside the card, or Escape
  closeBtn.addEventListener('click', () => setPopupOpen(false));

  popup.querySelectorAll('[data-popup-dismiss]').forEach(button => {
    button.addEventListener('click', () => setPopupOpen(false));
  });

  popup.addEventListener('click', event => {
    if (event.target === popup) setPopupOpen(false);
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') setPopupOpen(false);
  });
});
