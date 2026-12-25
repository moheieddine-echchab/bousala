// Liste des objectifs : filtres, tri, cartes et formulaire de création/édition.

import { categories, getState, goalProgress, save } from './store.js';
import {
  PRIORITY_LABELS, PRIORITY_ORDER, STATUS_LABELS,
  daysUntil, escapeHtml, formatDate, toast, todayISO, uid,
} from './utils.js';

let onOpenDetail = () => {};
export function setDetailHandler(fn) { onOpenDetail = fn; }

export function refreshCategoryControls() {
  const select = document.getElementById('filter-category');
  const current = select.value;
  select.innerHTML = '<option value="">Toutes les catégories</option>' +
    categories().map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
  select.value = [...select.options].some((o) => o.value === current) ? current : '';
  document.getElementById('category-suggestions').innerHTML =
    categories().map((c) => `<option value="${escapeHtml(c)}">`).join('');
}

function visibleGoals() {
  const search = document.getElementById('filter-search').value.trim().toLowerCase();
  const category = document.getElementById('filter-category').value;
  const status = document.getElementById('filter-status').value;
  const sort = document.getElementById('filter-sort').value;
  const goals = getState().goals.filter((g) =>
    (!search || `${g.title} ${g.description} ${g.category}`.toLowerCase().includes(search)) &&
    (!category || g.category === category) &&
    (!status || g.status === status));
  const by = {
    deadline: (a, b) => (a.deadline || '9999-12-31').localeCompare(b.deadline || '9999-12-31'),
    created: (a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''),
    progress: (a, b) => goalProgress(b) - goalProgress(a),
    priority: (a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority],
  };
  return goals.sort(by[sort] || by.deadline);
}

export function renderGoals() {
  const all = getState().goals;
  document.getElementById('empty-state').hidden = all.length > 0;
  const list = document.getElementById('goals-list');
  const goals = visibleGoals();
  if (all.length && !goals.length) {
    list.innerHTML = '<p class="hint">Aucun objectif ne correspond aux filtres.</p>';
    return;
  }
  list.innerHTML = goals.map(goalCard).join('');
  list.querySelectorAll('[data-action]').forEach((btn) => {
    btn.addEventListener('click', () => handleCardAction(btn.dataset.action, btn.dataset.id));
  });
}

function goalCard(goal) {
  const progress = goalProgress(goal);
  const overdue = goal.status !== 'done' && goal.deadline && daysUntil(goal.deadline) < 0;
  return `<article class="goal-card">
    <h3>${escapeHtml(goal.title)}</h3>
    ${goal.description ? `<p>${escapeHtml(goal.description)}</p>` : ''}
    <div class="goal-meta">
      <span class="badge">${escapeHtml(goal.category)}</span>
      <span class="badge ${goal.status === 'done' ? 'badge-done' : ''}">${STATUS_LABELS[goal.status]}</span>
      <span class="badge ${goal.priority === 'high' ? 'badge-high' : ''}">${PRIORITY_LABELS[goal.priority]}</span>
      ${goal.deadline ? `<span class="badge ${overdue ? 'badge-overdue' : ''}">Échéance : ${formatDate(goal.deadline)}</span>` : ''}
    </div>
    <div class="bar-row" aria-label="Progression ${progress} pour cent">
      <span>Progression</span>
      <span class="bar-track"><span class="bar-fill" style="display:block;width:${progress}%"></span></span>
      <span>${progress} %</span>
    </div>
    <p>${goal.milestones.filter((m) => m.done).length}/${goal.milestones.length} jalons ·
       ${goal.tasks.filter((t) => t.done).length}/${goal.tasks.length} tâches</p>
    <div class="goal-actions">
      <button class="btn btn-small" data-action="detail" data-id="${goal.id}">Jalons &amp; tâches</button>
      <button class="btn btn-small" data-action="edit" data-id="${goal.id}">Modifier</button>
      <button class="btn btn-small" data-action="toggle-done" data-id="${goal.id}">
        ${goal.status === 'done' ? 'Rouvrir' : 'Marquer terminé'}</button>
      <button class="btn btn-small btn-danger" data-action="delete" data-id="${goal.id}">Supprimer</button>
    </div>
  </article>`;
}

function handleCardAction(action, id) {
  const state = getState();
  const goal = state.goals.find((g) => g.id === id);
  if (!goal) return;
  if (action === 'detail') onOpenDetail(id);
  if (action === 'edit') openGoalDialog(goal);
  if (action === 'toggle-done') {
    goal.status = goal.status === 'done' ? 'active' : 'done';
    save();
    document.dispatchEvent(new CustomEvent('bousala:changed'));
  }
  if (action === 'delete' && confirm(`Supprimer définitivement « ${goal.title} » ?`)) {
    state.goals = state.goals.filter((g) => g.id !== id);
    save();
    toast('Objectif supprimé.');
    document.dispatchEvent(new CustomEvent('bousala:changed'));
  }
}

export function openGoalDialog(goal = null) {
  document.getElementById('goal-dialog-title').textContent =
    goal ? 'Modifier l\'objectif' : 'Nouvel objectif';
  document.getElementById('goal-id').value = goal?.id || '';
  document.getElementById('goal-title').value = goal?.title || '';
  document.getElementById('goal-description').value = goal?.description || '';
  document.getElementById('goal-category').value = goal?.category || '';
  document.getElementById('goal-deadline').value = goal?.deadline || '';
  document.getElementById('goal-status').value = goal?.status || 'active';
  document.getElementById('goal-priority').value = goal?.priority || 'medium';
  document.getElementById('goal-dialog').showModal();
  document.getElementById('goal-title').focus();
}

export function initGoalForm() {
  const dialog = document.getElementById('goal-dialog');
  document.getElementById('btn-goal-cancel').addEventListener('click', () => dialog.close());
  document.getElementById('goal-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const id = document.getElementById('goal-id').value;
    const fields = {
      title: document.getElementById('goal-title').value.trim(),
      description: document.getElementById('goal-description').value.trim(),
      category: document.getElementById('goal-category').value.trim() || 'Sans catégorie',
      deadline: document.getElementById('goal-deadline').value,
      status: document.getElementById('goal-status').value,
      priority: document.getElementById('goal-priority').value,
    };
    if (!fields.title) return;
    const state = getState();
    if (id) {
      Object.assign(state.goals.find((g) => g.id === id), fields);
      toast('Objectif mis à jour.');
    } else {
      state.goals.push({ id: uid(), createdAt: todayISO(), milestones: [], tasks: [], ...fields });
      toast('Objectif créé. Ajoutez-lui des jalons et des tâches !');
    }
    save();
    dialog.close();
    document.dispatchEvent(new CustomEvent('bousala:changed'));
  });
  for (const id of ['filter-search', 'filter-category', 'filter-status', 'filter-sort']) {
    document.getElementById(id).addEventListener('input', renderGoals);
  }
}
