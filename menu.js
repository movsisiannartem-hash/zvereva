const menu = document.querySelector('#site-menu');
const toggle = document.querySelector('.menu-toggle');
const mobile = window.matchMedia('(max-width: 900px)');

toggle.hidden = false;

toggle.addEventListener('click', () => {
  menu.showModal();
  toggle.setAttribute('aria-expanded', 'true');
  document.documentElement.classList.add('menu-open');
});

menu.addEventListener('close', () => {
  toggle.setAttribute('aria-expanded', 'false');
  document.documentElement.classList.remove('menu-open');
  if (mobile.matches) toggle.focus({ preventScroll: true });
});

menu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => menu.close());
});

mobile.addEventListener('change', ({ matches }) => {
  if (!matches && menu.open) menu.close();
});
