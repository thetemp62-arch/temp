// User Profiles Module
import { auth } from './firebase.js';
import { showToast, setInputValue, setText } from './ui.js';
import { updateDoc, doc, db } from './firebase.js';
import { getInitials } from './utils.js';

let showPastSlots = false;

export function setupProfileListener() {
  // This would be called to load user's slots and stats
  // For now, it's a placeholder
}

export async function editName() {
  const nameEl = document.getElementById('profileName');
  if (!nameEl) return;

  const currentName = nameEl.textContent;
  const input = document.createElement('input');
  input.type = 'text';
  input.value = currentName;
  input.style.cssText = 'font-size: 24px; font-weight: 700; background: none; border: none; border-bottom: 1px solid var(--primary); color: var(--text); width: 200px; padding: var(--spacing-sm) 0;';

  nameEl.textContent = '';
  nameEl.appendChild(input);
  input.focus();
  input.select();

  const saveName = async () => {
    const newName = input.value.trim();
    if (newName && newName !== currentName && auth.currentUser) {
      try {
        await updateDoc(doc(db, 'users', auth.currentUser.uid), { name: newName });
        nameEl.textContent = newName;
        document.getElementById('userName').textContent = newName;
        showToast('Name updated!', 'success');
      } catch (error) {
        showToast('Failed to update name: ' + error.message, 'error');
        nameEl.textContent = currentName;
      }
    } else {
      nameEl.textContent = currentName;
    }
  };

  input.addEventListener('blur', saveName);
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      input.blur();
    }
  });
}

export function togglePastMeals() {
  const pastSlots = document.getElementById('pastSlots');
  const btn = document.getElementById('togglePastMeals');

  if (!pastSlots || !btn) return;

  const isHidden = pastSlots.style.display === 'none';
  pastSlots.style.display = isHidden ? 'block' : 'none';
  btn.textContent = isHidden ? 'Hide' : 'Show';
}

export async function updateProfileStats() {
  // This would load user's stats from Firestore
  // Placeholder for now
  document.getElementById('statHosted').textContent = '0';
  document.getElementById('statJoined').textContent = '0';
  document.getElementById('statAdded').textContent = '0';
}

export async function renderUpcomingSlots() {
  // This would load upcoming slots from Firestore
  // Placeholder for now
  const container = document.getElementById('upcomingSlots');
  if (container) {
    container.innerHTML = '<p style="color: var(--text-muted); font-size: 14px;">No upcoming slots</p>';
  }
}

// Setup on load
document.addEventListener('DOMContentLoaded', () => {
  updateProfileStats();
  renderUpcomingSlots();
});
