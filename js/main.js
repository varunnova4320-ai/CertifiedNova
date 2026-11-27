/* ===========================
   certifiedNova - Main JavaScript
   =========================== */

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });
  // Close menu on nav link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });
}

// Sticky header shadow on scroll
const header = document.getElementById('siteHeader');
if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });
}

// Animate on scroll (IntersectionObserver)
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.anim').forEach(el => observer.observe(el));

// Counter animation
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = Math.floor(current).toLocaleString() + (el.dataset.suffix || '');
  }, 16);
}
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { animateCounter(e.target); counterObserver.unobserve(e.target); } });
}, { threshold: 0.5 });
document.querySelectorAll('[data-target]').forEach(el => counterObserver.observe(el));

// Active nav link
(function() {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) a.classList.add('active');
  });
})();

// Accordion
document.querySelectorAll('.accordion-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const body = btn.nextElementSibling;
    const isOpen = btn.classList.contains('open');
    // close all
    document.querySelectorAll('.accordion-btn').forEach(b => { b.classList.remove('open'); b.nextElementSibling.classList.remove('open'); });
    if (!isOpen) { btn.classList.add('open'); body.classList.add('open'); }
  });
});

// Tabs
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;
    const container = btn.closest('.tab-container');
    container.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    container.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    container.querySelector('#' + target).classList.add('active');
  });
});

// Course filter (courses page)
const filterBtns = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('courseSearch');
const courseCards = document.querySelectorAll('.course-card-wrap');

function filterCourses() {
  const activeBtn = document.querySelector('.filter-btn.active');
  const category = activeBtn ? activeBtn.dataset.cat : 'all';
  const search = searchInput ? searchInput.value.toLowerCase() : '';
  let count = 0;
  courseCards.forEach(wrap => {
    const cardCat = wrap.dataset.cat || '';
    const cardTitle = wrap.querySelector('.course-title')?.textContent.toLowerCase() || '';
    const catMatch = category === 'all' || cardCat === category;
    const searchMatch = !search || cardTitle.includes(search);
    if (catMatch && searchMatch) { wrap.style.display = ''; count++; } else { wrap.style.display = 'none'; }
  });
  const countEl = document.getElementById('courseCount');
  if (countEl) countEl.textContent = `Showing ${count} of ${courseCards.length} courses`;
}

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    filterCourses();
  });
});
if (searchInput) {
  searchInput.addEventListener('input', filterCourses);
  const urlQuery = new URLSearchParams(location.search).get('q');
  if (urlQuery) {
    searchInput.value = urlQuery;
    filterCourses();
  }
}

// Login / Register tab switch
const loginTab = document.getElementById('loginTab');
const registerTab = document.getElementById('registerTab');
const loginForm = document.getElementById('loginFormWrap');
const registerForm = document.getElementById('registerFormWrap');

function switchTab(show) {
  if (!loginTab) return;
  if (show === 'login') {
    loginTab.classList.add('active'); registerTab.classList.remove('active');
    loginForm.style.display = 'block'; registerForm.style.display = 'none';
  } else {
    registerTab.classList.add('active'); loginTab.classList.remove('active');
    registerForm.style.display = 'block'; loginForm.style.display = 'none';
  }
}
if (loginTab) loginTab.addEventListener('click', () => switchTab('login'));
if (registerTab) registerTab.addEventListener('click', () => switchTab('register'));

// Password toggle
document.querySelectorAll('.toggle-pwd').forEach(btn => {
  btn.addEventListener('click', () => {
    const input = document.getElementById(btn.dataset.target);
    if (!input) return;
    input.type = input.type === 'password' ? 'text' : 'password';
    btn.textContent = input.type === 'password' ? '👁️' : '🙈';
  });
});

// Contact form submit
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = document.getElementById('formMsg');
    if (msg) { msg.textContent = '✅ Message sent! We\'ll reply within 24 hours.'; msg.style.color = '#0e9f6e'; msg.style.display = 'block'; }
    contactForm.reset();
  });
}
