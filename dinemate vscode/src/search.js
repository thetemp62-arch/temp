// Global Search Module
import { showToast } from './ui.js';

export async function performSearch(query) {
  if (!query || query.length < 2) {
    document.getElementById('searchResults').innerHTML = '';
    return;
  }

  try {
    const results = {
      users: [],
      restaurants: [],
      slots: []
    };

    // Would implement actual search across Firestore collections
    // For now, placeholder
    renderSearchResults(results);
  } catch (error) {
    showToast('Search failed: ' + error.message, 'error');
  }
}

function renderSearchResults(results) {
  const container = document.getElementById('searchResults');
  if (!container) return;

  if (results.users.length === 0 && results.restaurants.length === 0 && results.slots.length === 0) {
    container.innerHTML = '<div class="empty-state">No results found</div>';
    return;
  }

  let html = '';

  if (results.users.length > 0) {
    html += '<h3>Users</h3>';
    html += results.users.map(u => `<div class="panel-item">${u.name}</div>`).join('');
  }

  if (results.restaurants.length > 0) {
    html += '<h3 style="margin-top: var(--spacing-lg);">Restaurants</h3>';
    html += results.restaurants.map(r => `<div class="panel-item">${r.name}</div>`).join('');
  }

  if (results.slots.length > 0) {
    html += '<h3 style="margin-top: var(--spacing-lg);">Dining Slots</h3>';
    html += results.slots.map(s => `<div class="panel-item">${s.restaurantName}</div>`).join('');
  }

  container.innerHTML = html;
}
