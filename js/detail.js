// Panneau de détail : jalons et tâches d'un objectif.

import { getState, goalProgress, save } from './store.js';
import { escapeHtml, formatDate, toast, uid } from './utils.js';

let currentId = null;

export function openDetail(id) {
  currentId = id;
  renderDetail();
  const panel = document.getElementById('goal-detail');
  panel.hidden = false;
  panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function closeDetail() {
  currentId = null;
  document.getElementById('goal-detail').hidden = true;
}

export function renderDetail() {
  if (!currentId) return;
  const goal = getState().goals.find((g) => g.id === currentId);
  if (!goal) { closeDetail(); return; }
  document.getElementById('detail-title').textContent =
    `${goal.title} — ${goalProgress(goal)} %`;
  document.getElementById('detail-body').innerHTML = `
    <div class="detail-cols">
      <div>
        <h3>Jalons</h3>
        <p class="hint">Les grandes étapes qui jalonnent le chemin.</p>
        ${checkList(goal, 'milestones')}
        ${addForm('milestones', 'Nouveau jalon…')}
      </div>
      <div>
        <h3>Tâches</h3>
        <p class="hint">Les actions concrètes, avec une date si besoin.</p>
        ${checkList(goal, 'tasks')}
        ${addForm('tasks', 'Nouvelle tâche…')}
      </div>
    </div>`;
  bindDetailEvents(goal);
}

function checkList(goal, kind) {
  if (!goal[kind].length) return '<p class="hint">Rien pour le moment.</p>';
  return `<ul class="check-list">${goal[kind].map((item) => `
    <li>
      <input type="checkbox" data-toggle="${kind}" data-id="${item.id}" ${item.done ? 'checked' : ''}
             aria-label="Marquer « ${escapeHtml(item.title)} » comme fait">
      <span class="${item.done ? 'done-text' : ''}">${escapeHtml(item.title)}</span>
      ${item.due ? `<span class="badge">${formatDate(item.due)}</span>` : ''}
      <span class="spacer"></span>
      <button class="btn btn-small btn-danger" data-remove="${kind}" data-id="${item.id}"
              aria-label="Supprimer « ${escapeHtml(item.title)} »">✕</button>
    </li>`).join('')}</ul>`;
}

function addForm(kind, placeholder) {
  return `<form class="inline-form" data-add="${kind}">
    <input type="text" name="title" required maxlength="120" placeholder="${placeholder}">
    ${kind === 'tasks' ? '<input type="date" name="due" aria-label="Date de la tâche">' : ''}
    <button class="btn btn-primary btn-small" type="submit">Ajouter</button>
  </form>`;
}

function bindDetailEvents(goal) {
  const body = document.getElementById('detail-body');
  body.querySelectorAll('[data-toggle]').forEach((box) => {
    box.addEventListener('change', () => {
      const item = goal[box.dataset.toggle].find((i) => i.id === box.dataset.id);
      if (item) item.done = box.checked;
      save();
      document.dispatchEvent(new CustomEvent('bousala:changed'));
    });
  });
  body.querySelectorAll('[data-remove]').forEach((btn) => {
    btn.addEventListener('click', () => {
      goal[btn.dataset.remove] = goal[btn.dataset.remove].filter((i) => i.id !== btn.dataset.id);
      save();
      toast('Élément supprimé.');
      document.dispatchEvent(new CustomEvent('bousala:changed'));
    });
  });
  body.querySelectorAll('[data-add]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const title = form.elements.title.value.trim();
      if (!title) return;
      goal[form.dataset.add].push({
        id: uid(), title, done: false,
        due: form.elements.due ? form.elements.due.value : '',
      });
      save();
      document.dispatchEvent(new CustomEvent('bousala:changed'));
    });
  });
}

export function initDetail() {
  document.getElementById('btn-close-detail').addEventListener('click', closeDetail);
}
