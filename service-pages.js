const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');
const servicesMenu = document.querySelector('.nav-dropdown');
const servicesButton = servicesMenu?.querySelector('button');

function closeMenu() {
  navigation?.classList.remove('open');
  document.body.classList.remove('menu-open');
  menuButton?.setAttribute('aria-expanded', 'false');
}

menuButton?.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  document.body.classList.toggle('menu-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
});

servicesButton?.addEventListener('click', () => {
  const open = servicesMenu.classList.toggle('open');
  servicesButton.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('.main-nav a').forEach(link => link.addEventListener('click', closeMenu));
document.querySelectorAll('[data-current-year]').forEach(node => {
  node.textContent = new Date().getFullYear();
});
