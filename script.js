const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');
const servicesMenu = document.querySelector('.nav-dropdown');
const servicesButton = servicesMenu?.querySelector('button');
const overviewModal = document.querySelector('#overview-modal');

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

document.querySelector('[data-open-overview]')?.addEventListener('click', () => overviewModal?.showModal());
document.querySelector('.modal-close')?.addEventListener('click', () => overviewModal?.close());
document.querySelector('[data-close-overview]')?.addEventListener('click', () => overviewModal?.close());
overviewModal?.addEventListener('click', event => {
  if (event.target === overviewModal) overviewModal.close();
});

const quoteForm = document.querySelector('#quote-form');
quoteForm?.addEventListener('submit', event => {
  event.preventDefault();
  const message = quoteForm.querySelector('.form-message');
  if (!quoteForm.checkValidity()) {
    quoteForm.reportValidity();
    return;
  }
  const name = new FormData(quoteForm).get('name').trim().split(/\s+/)[0];
  message.textContent = `Thank you${name ? `, ${name}` : ''}. Your request is ready for our AI solutions team.`;
  message.classList.add('visible');
  quoteForm.reset();
});

const navLinks = [...document.querySelectorAll('.main-nav > a[href^="#"]')];
const sections = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
const observer = new IntersectionObserver(entries => {
  const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
  if (!visible) return;
  navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${visible.target.id}`));
}, { rootMargin: '-30% 0px -60%', threshold: [0, .25, .6] });
sections.forEach(section => observer.observe(section));

document.querySelector('#year').textContent = new Date().getFullYear();
