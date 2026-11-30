/**
 * Dynamic Portfolio Loader (from data/projects.json), Category Filtering & Preview Modal.
 */

import { fetchJSON, escapeHTML, smoothScrollTo } from './utils.js';
import { observeDynamicElements } from './animations.js';

let allProjects = [];
let lastFocusedElement = null;

export async function initPortfolio() {
  const grid = document.getElementById('portfolio-grid');
  const filterContainer = document.getElementById('portfolio-filters');
  if (!grid) return;

  try {
    allProjects = await fetchJSON('data/projects.json');
    renderProjects(grid, allProjects);
    observeDynamicElements(grid);

    if (filterContainer) {
      bindFilterButtons(filterContainer, grid);
    }

    bindModalEvents(grid);
  } catch (error) {
    console.error(error);
    grid.innerHTML = `
      <div class="loading-placeholder">
        Nie udało się wczytać projektów z pliku <code>data/projects.json</code>. Uruchom projekt przez serwer lokalny (np. Live Server).
      </div>
    `;
  }
}

function renderProjects(container, projects) {
  if (!projects.length) {
    container.innerHTML = `
      <div class="loading-placeholder">
        Brak projektów w wybranej kategorii.
      </div>
    `;
    return;
  }

  container.innerHTML = projects
    .map((project) => {
      const demoBadge = project.isDemo
        ? '<span class="badge-demo" title="Projekt demonstracyjny">DEMO</span>'
        : '';

      const techTags = project.technologies
        .map((tech) => `<span class="project-tech-tag">${escapeHTML(tech)}</span>`)
        .join('');

      return `
        <article class="project-card reveal" style="--project-accent: ${escapeHTML(project.accentColor || '#1e3a8a')}">
          <div class="project-thumb">
            <div class="project-badges">
              ${demoBadge}
              <span class="badge-category">${escapeHTML(project.categoryLabel)}</span>
            </div>
            <div class="project-wireframe" aria-hidden="true">
              <div class="wireframe-bar"></div>
              <div class="wireframe-bar short"></div>
            </div>
          </div>
          <div class="project-body">
            <h3 class="project-title">${escapeHTML(project.title)}</h3>
            <p class="project-desc">${escapeHTML(project.shortDescription)}</p>
            <div class="project-tech-list">
              ${techTags}
            </div>
            <button
              type="button"
              class="btn btn-secondary project-preview-btn"
              data-project-id="${escapeHTML(project.id)}"
            >
              Podgląd projektu
            </button>
          </div>
        </article>
      `;
    })
    .join('');
}

function bindFilterButtons(filterContainer, grid) {
  const buttons = filterContainer.querySelectorAll('.filter-btn');

  filterContainer.addEventListener('click', (event) => {
    const btn = event.target.closest('.filter-btn');
    if (!btn) return;

    const filterValue = btn.getAttribute('data-filter');

    buttons.forEach((b) => {
      const isActive = b === btn;
      b.classList.toggle('active', isActive);
      b.setAttribute('aria-selected', String(isActive));
    });

    const filtered =
      filterValue === 'all'
        ? allProjects
        : allProjects.filter((project) => project.category === filterValue);

    renderProjects(grid, filtered);
    observeDynamicElements(grid);
  });
}

function bindModalEvents(grid) {
  const modal = document.getElementById('project-modal');
  const modalContent = document.getElementById('modal-content');
  const closeBtn = document.getElementById('modal-close-btn');

  if (!modal || !modalContent || !closeBtn) return;

  grid.addEventListener('click', (event) => {
    const previewBtn = event.target.closest('.project-preview-btn');
    if (!previewBtn) return;

    const projectId = previewBtn.getAttribute('data-project-id');
    const project = allProjects.find((p) => p.id === projectId);
    if (!project) return;

    lastFocusedElement = previewBtn;
    openProjectModal(modal, modalContent, closeBtn, project);
  });

  closeBtn.addEventListener('click', () => closeProjectModal(modal));

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeProjectModal(modal);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) {
      closeProjectModal(modal);
    }
  });
}

function openProjectModal(modal, modalContent, closeBtn, project) {
  const demoBadge = project.isDemo
    ? '<span class="badge-demo">PROJEKT DEMO</span>'
    : '';

  const featuresList = project.features
    .map((item) => `<li>${escapeHTML(item)}</li>`)
    .join('');

  const techList = project.technologies
    .map((tech) => `<span class="project-tech-tag">${escapeHTML(tech)}</span>`)
    .join('');

  modalContent.innerHTML = `
    <div class="modal-header-badges">
      ${demoBadge}
      <span class="badge-category">${escapeHTML(project.categoryLabel)}</span>
    </div>
    <h2 class="modal-title" id="modal-title">${escapeHTML(project.title)}</h2>
    <p class="modal-desc">${escapeHTML(project.fullDescription)}</p>
    <h3 class="modal-subtitle">Kluczowe elementy realizacji:</h3>
    <ul class="modal-features">
      ${featuresList}
    </ul>
    <h3 class="modal-subtitle">Technologie:</h3>
    <div class="project-tech-list">
      ${techList}
    </div>
    <div class="modal-actions">
      <button type="button" class="btn btn-primary" id="modal-order-similar">
        Zamów podobną stronę
      </button>
      <button type="button" class="btn btn-secondary" id="modal-dismiss-btn">
        Zamknij podgląd
      </button>
    </div>
  `;

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  closeBtn.focus();

  const orderBtn = document.getElementById('modal-order-similar');
  const dismissBtn = document.getElementById('modal-dismiss-btn');

  if (orderBtn) {
    orderBtn.addEventListener('click', () => {
      closeProjectModal(modal);
      const subjectInput = document.getElementById('project-subject');
      const typeSelect = document.getElementById('website-type');

      if (subjectInput) {
        subjectInput.value = `Zapytanie o projekt w stylu: ${project.title}`;
      }
      if (typeSelect && project.category) {
        typeSelect.value = project.category;
      }
      smoothScrollTo('#contact');
    });
  }

  if (dismissBtn) {
    dismissBtn.addEventListener('click', () => closeProjectModal(modal));
  }
}

function closeProjectModal(modal) {
  modal.hidden = true;
  document.body.style.overflow = '';
  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }
}