/**
 * Utility helper functions used across modules.
 */

/**
 * Safely escapes HTML special characters to prevent XSS when rendering JSON data.
 * @param {string} value
 * @returns {string}
 */
export function escapeHTML(value) {
  if (typeof value !== 'string') return '';
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return value.replace(/[&<>"']/g, (char) => map[char]);
}

/**
 * Fetches JSON data from a relative path with clean error handling.
 * @param {string} url
 * @returns {Promise<any>}
 */
export async function fetchJSON(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Błąd HTTP ${response.status} podczas pobierania ${url}`);
  }
  return response.json();
}

/**
 * Smoothly scrolls to a target element taking sticky header height into account.
 * @param {string} selector
 */
export function smoothScrollTo(selector) {
  const target = document.querySelector(selector);
  if (!target) return;

  const header = document.getElementById('site-header');
  const headerOffset = header ? header.offsetHeight : 76;
  const elementPosition = target.getBoundingClientRect().top + window.scrollY;
  const offsetPosition = Math.max(0, elementPosition - headerOffset);

  window.scrollTo({
    top: offsetPosition,
    behavior: 'smooth'
  });
}