/* =====================================================
   SCRIPT.JS — Sharan Mahendra Portfolio
   Features:
     - Smooth scrolling
     - Active nav link on scroll
     - Scroll reveal animations
     - Navbar shadow on scroll
     - Hamburger menu toggle
     - Dynamic footer year
   ===================================================== */

/* =====================================================
   1. FOOTER YEAR
   Auto-updates the copyright year
   ===================================================== */
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

/* =====================================================
   2. NAVBAR — scroll shadow + hamburger menu
   ===================================================== */
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

/* =====================================================
   3. ACTIVE NAV LINK ON SCROLL
   Highlights the correct nav link as user scrolls
   ===================================================== */
const sections  = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-link');

const observerOptions = {
  root: null,
  rootMargin: `-${navbar.offsetHeight}px 0px -55% 0px`,
  threshold: 0,
};

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinkEls.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, observerOptions);

sections.forEach(section => sectionObserver.observe(section));

/* =====================================================
   4. SCROLL REVEAL ANIMATIONS
   Fades in elements with class "reveal" as they
   enter the viewport
   ===================================================== */
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const siblings = entry.target.parentElement?.querySelectorAll('.reveal') || [];
      let delay = 0;
      siblings.forEach((el, i) => {
        if (el === entry.target) delay = i * 80;
      });

      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);

      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -40px 0px',
});

revealElements.forEach(el => revealObserver.observe(el));

/* =====================================================
   5. SMOOTH SCROLLING with navbar offset
   Handles all anchor links that point to #sections
   ===================================================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') {
      e.preventDefault();
      return;
    }

    const targetEl = document.querySelector(targetId);
    if (!targetEl) return;

    e.preventDefault();
    const offsetTop = targetEl.getBoundingClientRect().top + window.pageYOffset - navbar.offsetHeight;
    window.scrollTo({
      top: offsetTop,
      behavior: 'smooth',
    });
  });
});

/* =====================================================
   6. HERO — subtle entrance animation on load
   ===================================================== */
window.addEventListener('load', () => {
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    setTimeout(() => {
      heroContent.classList.add('visible');
    }, 150);
  }
});