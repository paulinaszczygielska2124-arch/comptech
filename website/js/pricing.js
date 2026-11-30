/**
 * Dynamic Pricing Loader (from data/services.json) & Contact Form Auto-Prefill.
 */

import { fetchJSON, escapeHTML, smoothScrollTo } from './utils.js';
import { observeDynamicElements } from './animations.js';

export async function initPricing() {
  const grid = document.getElementById('pricing-grid');
  if (!grid) return;

  try {
    const services = await fetchJSON('data/services.json');
    renderPricingCards(grid, services);
    observeDynamicElements(grid);
    bindPricingSelection(grid, services);
  } catch (error) {
    console.error(error);
    grid.innerHTML = `
      <div class="loading-placeholder">
        Nie udało się wczytać cennika. Upewnij się, że strona jest uruchomiona przez serwer lokalny (np. VS Code Live Server).
      </div>
    `;
  }
}

function renderPricingCards(container, services) {
  container.innerHTML = services
    .map((service) => {
      const featuredClass = service.featured ? 'featured' : '';
      const badgeHTML = service.featured
        ? '<span class="pricing-badge">Najczęściej wybierane</span>'
        : '';
      const prefixHTML = service.pricePrefix
        ? `<span class="pricing-prefix">${escapeHTML(service.pricePrefix)}</span>`
        : '';

      const featuresHTML = service.features
        .map((feat) => `<li>${escapeHTML(feat)}</li>`)
        .join('');

      return `
        <article class="pricing-card reveal ${featuredClass}">
          ${badgeHTML}
          <h3 class="pricing-name">${escapeHTML(service.name)}</h3>
          <div class="pricing-price-box">
            ${prefixHTML}
            <span class="pricing-amount">${escapeHTML(service.price)}</span>
          </div>
          <p class="pricing-desc">${escapeHTML(service.description)}</p>
          <ul class="pricing-features">
            ${featuresHTML}
          </ul>
          <button
            type="button"
            class="btn ${service.featured ? 'btn-primary' : 'btn-secondary'} pricing-select-btn"
            data-service-id="${escapeHTML(service.id)}"
          >
            Wybierz pakiet
          </button>
        </article>
      `;
    })
    .join('');
}

function bindPricingSelection(container, services) {
  container.addEventListener('click', (event) => {
    const btn = event.target.closest('.pricing-select-btn');
    if (!btn) return;

    const serviceId = btn.getAttribute('data-service-id');
    const selectedService = services.find((item) => item.id === serviceId);
    if (!selectedService) return;

    const subjectInput = document.getElementById('project-subject');
    const typeSelect = document.getElementById('website-type');
    const budgetSelect = document.getElementById('project-budget');

    if (subjectInput) {
      subjectInput.value = selectedService.subject;
      subjectInput.dispatchEvent(new Event('input', { bubbles: true }));
    }

    if (typeSelect) {
      typeSelect.value = selectedService.id;
      typeSelect.dispatchEvent(new Event('change', { bubbles: true }));
    }

    if (budgetSelect && selectedService.budgetValue) {
      budgetSelect.value = selectedService.budgetValue;
      budgetSelect.dispatchEvent(new Event('change', { bubbles: true }));
    }

    smoothScrollTo('#contact');

    // Focus description field after scroll so user can immediately write details
    setTimeout(() => {
      const descField = document.getElementById('project-description');
      if (descField) descField.focus();
    }, 550);
  });
}