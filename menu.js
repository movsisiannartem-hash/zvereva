const menu = document.querySelector('#site-menu');
const toggle = document.querySelector('.menu-toggle');
const mobile = window.matchMedia('(max-width: 900px)');
const statusToast = document.querySelector('.status-toast');
let statusTimeout;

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

document.querySelectorAll('[data-unavailable]').forEach((button) => {
  button.addEventListener('click', () => {
    if (menu.open) menu.close();
    window.clearTimeout(statusTimeout);
    statusToast.textContent = 'Блок в разработке';
    statusTimeout = window.setTimeout(() => {
      statusToast.textContent = '';
    }, 3200);
  });
});

mobile.addEventListener('change', ({ matches }) => {
  if (!matches && menu.open) menu.close();
});
