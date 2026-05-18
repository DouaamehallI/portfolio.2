'use strict';

/* ── Theme ─────────────────────────────────────────────── */
const html        = document.documentElement;
const themeBtn    = document.getElementById('themeToggle');
const themeIcon   = document.getElementById('themeIcon');
const THEME_KEY   = 'dPortTheme';

function applyTheme(t) {
  html.setAttribute('data-theme', t);
  themeIcon.textContent = t === 'dark' ? '◐' : '◑';
  localStorage.setItem(THEME_KEY, t);
}
applyTheme(localStorage.getItem(THEME_KEY) || 'dark');

themeBtn.addEventListener('click', () => {
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  themeBtn.style.transform = 'scale(0.85) rotate(20deg)';
  setTimeout(() => { themeBtn.style.transform = ''; }, 150);
});

/* ── Scroll Reveal ─────────────────────────────────────── */
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

document.querySelectorAll('.reveal, .reveal-group').forEach(el => io.observe(el));

/* ── Smooth Scroll ─────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    window.scrollTo({
      top: target.getBoundingClientRect().top + scrollY - 64,
      behavior: 'smooth'
    });
  });
});

/* ── Spotlight ─────────────────────────────────────────── */
const spot = document.getElementById('spotlight');
let raf;
window.addEventListener('mousemove', e => {
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(() => {
    spot.style.left = e.clientX + 'px';
    spot.style.top  = e.clientY + 'px';
  });
});

/* ── Card tilt (desktop only) ─────────────────────────── */
if (matchMedia('(hover:hover)').matches) {
  document.querySelectorAll('.bcard, .proj-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transition = 'transform .07s linear, background .22s, border-color .22s';
    });
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width  - .5;
      const y = (e.clientY - r.top)  / r.height - .5;
      card.style.transform =
        `translateY(-3px) rotateX(${(-y * 6).toFixed(1)}deg) rotateY(${(x * 6).toFixed(1)}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transition = 'transform .35s ease, background .22s, border-color .22s';
      card.style.transform = '';
    });
  });
}

/* ── Active nav on scroll ──────────────────────────────── */
const sections   = document.querySelectorAll('section[id], footer[id]');
const navLinks   = document.querySelectorAll('.nav-links a');

new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    navLinks.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === `#${e.target.id}`);
    });
  });
}, { rootMargin: '-40% 0px -50% 0px' }).observe
// observe each section
sections.forEach(s =>
  new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      navLinks.forEach(a =>
        a.classList.toggle('active', a.getAttribute('href') === `#${e.target.id}`)
      );
    });
  }, { rootMargin: '-40% 0px -50% 0px' }).observe(s)
);