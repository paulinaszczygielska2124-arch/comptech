/**
 * Main Application Entry Point.
 * Initializes all modular features once the DOM is ready.
 */

import { initTheme } from './theme.js';
import { initNavigation } from './navigation.js';
import { initAnimations } from './animations.js';
import { initPricing } from './pricing.js';
import { initPortfolio } from './portfolio.js';
import { initContactForm } from './contact.js';

document.addEventListener('DOMContentLoaded', () => {
  // Set dynamic copyright year in footer
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Initialize core UI & interactive modules
  initTheme();
  initNavigation();
  initAnimations();
  initPricing();
  initPortfolio();
  initContactForm();
});