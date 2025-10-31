// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (!href || href === '#') return;
    const id = href.substring(1);
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      const top = el.getBoundingClientRect().top + window.pageYOffset - 66;
      window.scrollTo({ top, behavior: 'smooth' });
      // close mobile menu if open
      const nav = document.querySelector('nav ul');
      if (nav && nav.classList.contains('show')) nav.classList.remove('show');
    }
  });
});

// Mobile menu: inject toggle button and styles
(function setupMobileMenu(){
  const nav = document.querySelector('nav ul');
  if (!nav) return;
  const toggle = document.createElement('button');
  toggle.className = 'menu-toggle';
  toggle.innerText = '☰';
  const navWrap = document.querySelector('header .nav');
  navWrap.insertBefore(toggle, nav);

  toggle.addEventListener('click', () => nav.classList.toggle('show'));
})();

// Contact form demo handler
const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    alert('Quote request sent (demo). Please contact +91-7206665000');
    form.reset();
  });
}

// set current year in footer
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
