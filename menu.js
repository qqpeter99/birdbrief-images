// Header menu: close it after a link is chosen, on a click outside, or on Escape.
(function () {
  const menu = document.querySelector('details.menu');
  if (!menu) return;
  document.addEventListener('click', e => {
    if (menu.open && (!menu.contains(e.target) || e.target.closest('nav a'))) menu.open = false;
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
  });
})();
