/**
 * Mobile menu toggle, smooth scrolling links, active section spy, and back-to-top button.
 */

import { smoothScrollTo } from './utils.js';

export function initNavigation() {
  const header = document.getElementById('site-header');
  const menuBtn = document.getElementById('mobile-menu-btn');
  const nav = document.getElementById('main-nav');
  const navLinks = document.querySelectorAll('.nav-link');
  const backToTopBtn = document.getElementById('back-to-top');
  const sections = document.querySelectorAll('main section[id]');

  // Mobile Menu Toggle
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!isExpanded));
      nav.classList.toggle('open', !isExpanded);
    });

    // Close mobile menu on Escape key
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        menuBtn.setAttribute('aria-expanded', 'false');
        nav.classList.remove('open');
        menuBtn.focus();
      }
    });
  }

  // Smooth scrolling for internal anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const targetEl = document.querySelector(href);
      if (!targetEl) return;

      event.preventDefault();
      smoothScrollTo(href);

      // Close mobile navigation if open
      if (menuBtn && nav && nav.classList.contains('open')) {
        menuBtn.setAttribute('aria-expanded', 'false');
        nav.classList.remove('open');
      }
    });
  });

  // Back-to-top button click
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Scroll listener: header shadow, back-to-top visibility & active section highlight
  const handleScroll = () => {
    const scrollY = window.scrollY;

    if (header) {
      header.classList.toggle('scrolled', scrollY > 20);
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', scrollY > 450);
    }

    // Active section detection
    const offset = (header ? header.offsetHeight : 76) + 120;
    let currentSectionId = 'hero';

    sections.forEach((section) => {
      const top = section.offsetTop - offset;
      const height = section.offsetHeight;
      if (scrollY >= top && scrollY < top + height) {
        currentSectionId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const isMatch = link.getAttribute('data-section') === currentSectionId;
      link.classList.toggle('active', isMatch);
    });
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}