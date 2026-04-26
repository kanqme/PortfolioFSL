// Portfolio FSL — script.js

// Init Lucide icons
lucide.createIcons();

// ── NAVBAR SCROLL ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
}, { passive: true });

// ── MOBILE MENU ──
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
if (hamburger) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });
}
function closeMobile() {
  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
}

// ── HERO SPOTLIGHT (mouse follow) ──
const spotlight = document.getElementById('heroSpotlight');
if (spotlight) {
  document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth) * 100;
    const y = (e.clientY / window.innerHeight) * 100;
    spotlight.style.background = `radial-gradient(circle 600px at ${x}% ${y}%, rgba(79,110,247,0.07), transparent 70%)`;
  }, { passive: true });
}

// ── HERO BG TEXT PARALLAX ──
const heroBgText = document.getElementById('heroBgText');
if (heroBgText) {
  window.addEventListener('scroll', () => {
    const y = window.scrollY * 0.25;
    heroBgText.style.transform = `translate(-50%, calc(-50% + ${y}px))`;
  }, { passive: true });
}

// ── REVEAL ON SCROLL ──
const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-up');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Stagger children with class reveal-up
      if (entry.target.classList.contains('reveal-up')) {
        const siblings = entry.target.parentElement.querySelectorAll('.reveal-up');
        let delay = 0;
        siblings.forEach((el, i) => {
          if (el === entry.target) delay = i * 80;
        });
        setTimeout(() => entry.target.classList.add('visible'), delay);
      } else {
        entry.target.classList.add('visible');
      }
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObserver.observe(el));

// ── SKILL BARS ──
const skillsSection = document.getElementById('competenze');
if (skillsSection) {
  const skillObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      document.querySelectorAll('.progress').forEach((bar, i) => {
        setTimeout(() => {
          bar.style.width = bar.getAttribute('data-width');
        }, i * 80);
      });
      skillObserver.unobserve(skillsSection);
    }
  }, { threshold: 0.2 });
  skillObserver.observe(skillsSection);
}

// ── COUNTER ANIMATION ──
function animateCounter(el) {
  const target = parseFloat(el.getAttribute('data-target'));
  const isDecimal = target % 1 !== 0;
  const duration = 1400;
  const start = performance.now();
  const update = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = eased * target;
    el.textContent = isDecimal ? current.toFixed(1) : Math.round(current);
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

const statsSection = document.getElementById('chi-sono');
if (statsSection) {
  const statsObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      document.querySelectorAll('.stat-num').forEach(animateCounter);
      statsObserver.unobserve(statsSection);
    }
  }, { threshold: 0.3 });
  statsObserver.observe(statsSection);
}

// ── ACTIVE NAV LINK ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 100;
    if (window.scrollY >= top) current = section.getAttribute('id');
  });
  navLinks.forEach(a => {
    a.style.color = '';
    if (a.getAttribute('href') === '#' + current) {
      a.style.color = 'var(--text)';
    }
  });
}, { passive: true });
