// Revue hebdomadaire : réussites, obstacles, priorité suivante, historique.

import { getState, save } from './store.js';
import { escapeHtml, formatDate, toast, todayISO, uid } from './utils.js';

export function renderReviews() {
  const el = document.getElementById('reviews-list');
  const reviews = [...getState().reviews]
    .sort((a, b) => b.week.localeCompare(a.week));
  if (!reviews.length) {
    el.innerHTML = '<p class="hint">Aucune revue enregistrée pour le moment.</p>';
    return;
  }
  el.innerHTML = reviews.map((r) => `
    <article class="review-card">
      <h4>Semaine du ${formatDate(r.week)} — ${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</h4>
      ${r.wins ? `<p><strong>Réussites :</strong> ${escapeHtml(r.wins)}</p>` : ''}
      ${r.obstacles ? `<p><strong>Obstacles :</strong> ${escapeHtml(r.obstacles)}</p>` : ''}
      ${r.focus ? `<p><strong>Priorité suivante :</strong> ${escapeHtml(r.focus)}</p>` : ''}
      <button class="btn btn-small btn-danger" data-delete-review="${r.id}">Supprimer</button>
    </article>`).join('');
  el.querySelectorAll('[data-delete-review]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const state = getState();
      state.reviews = state.reviews.filter((r) => r.id !== btn.dataset.deleteReview);
      save();
      toast('Revue supprimée.');
      document.dispatchEvent(new CustomEvent('bousala:changed'));
    });
  });
}

export function initReviewForm() {
  document.getElementById('review-week').value = todayISO();
  document.getElementById('review-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const week = document.getElementById('review-week').value;
    if (!week) return;
    getState().reviews.push({
      id: uid(),
      week,
      rating: Number(document.getElementById('review-rating').value) || 3,
      wins: document.getElementById('review-wins').value.trim(),
      obstacles: document.getElementById('review-obstacles').value.trim(),
      focus: document.getElementById('review-focus').value.trim(),
      createdAt: todayISO(),
    });
    save();
    event.target.reset();
    document.getElementById('review-week').value = todayISO();
    document.getElementById('review-rating').value = 3;
    toast('Revue hebdomadaire enregistrée.');
    document.dispatchEvent(new CustomEvent('bousala:changed'));
  });
}
