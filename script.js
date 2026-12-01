// Mobile navigation, scroll effects, active section and small interactions.
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const navItems = document.querySelectorAll('.nav-link');
const toTop = document.getElementById('toTop');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

navItems.forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Reveal elements as they enter the viewport.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

// Update active navigation link and show the back-to-top button.
const sections = document.querySelectorAll('main section[id]');
window.addEventListener('scroll', () => {
  toTop.classList.toggle('show', window.scrollY > 450);
  let current = 'home';
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 150) current = section.id;
  });
  navItems.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
});

toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Keep the copyright year current.
document.getElementById('year').textContent = new Date().getFullYear();

// IMPORTANT: Replace these placeholders with your own contact details.
const emailAddress = 'praxpotdar@gmail.com';
const linkedinUrl = 'www.linkedin.com/in/pratiksha-potdar-580291451';
document.getElementById('emailLink').href = `mailto:${emailAddress}`;
document.getElementById('linkedinLink').href = linkedinUrl;
