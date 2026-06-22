const header = document.getElementById('site-header');
const menuButton = document.querySelector('.menu-toggle');
const nav = document.getElementById('main-nav');
const links = [...document.querySelectorAll('.nav-link')];
const sections = [...document.querySelectorAll('main > section[id]')];

function setActive(id) {
  links.forEach((link) => {
    const isActive = link.getAttribute('href') === `#${id}`;
    link.classList.toggle('active', isActive);
    if (isActive) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

function closeMenu() {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}

menuButton.addEventListener('click', () => {
  const willOpen = !nav.classList.contains('open');
  nav.classList.toggle('open', willOpen);
  menuButton.setAttribute('aria-expanded', String(willOpen));
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', () => {
    const id = link.getAttribute('href').slice(1);
    if (id) setActive(id);
    closeMenu();
  });
});

const observer = new IntersectionObserver((entries) => {
  const visible = entries
    .filter((entry) => entry.isIntersecting)
    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
  if (visible) setActive(visible.target.id);
}, { rootMargin: '-35% 0px -55% 0px', threshold: [0, .1, .25] });

sections.forEach((section) => observer.observe(section));

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

window.addEventListener('resize', () => {
  if (window.innerWidth > 800) closeMenu();
});

const colorsSection = document.getElementById('colores');
const colorChoices = [...document.querySelectorAll('.color-choice')];

colorChoices.forEach((button) => {
  button.addEventListener('click', () => {
    const color = button.dataset.color;
    colorsSection.dataset.productColor = color;
    colorChoices.forEach((choice) => {
      const isActive = choice === button;
      choice.classList.toggle('active', isActive);
      choice.setAttribute('aria-pressed', String(isActive));
    });
  });
});
