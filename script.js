const nav = document.getElementById('nav');
const links = document.querySelectorAll('ul a');
const sections = document.querySelectorAll('section');

// Scroll effect
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);

  // Active link highlight
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 100) {
      current = sec.id;
    }
  });

  links.forEach(a => {
    a.classList.toggle(
      'active',
      a.getAttribute('href') === `#${current}`
    );
  });
});

// Smooth scroll
links.forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    document
      .querySelector(a.getAttribute('href'))
      .scrollIntoView({ behavior: 'smooth' });
  });
});