// Tableau de bord : indicateurs, progression par catégorie, échéances.

import { getState, goalProgress } from './store.js';
import { daysUntil, escapeHtml, formatDate } from './utils.js';

export function computeStats(goals) {
  const tasks = goals.flatMap((g) => g.tasks);
  const active = goals.filter((g) => g.status === 'active');
  return {
    total: goals.length,
    active: active.length,
    done: goals.filter((g) => g.status === 'done').length,
    overdue: active.filter((g) => g.deadline && daysUntil(g.deadline) < 0).length,
    tasksDone: tasks.filter((t) => t.done).length,
    tasksTotal: tasks.length,
    avgProgress: goals.length
      ? Math.round(goals.reduce((sum, g) => sum + goalProgress(g), 0) / goals.length)
      : 0,
  };
}

export function renderDashboard() {
  const { goals } = getState();
  const s = computeStats(goals);
  document.getElementById('dashboard-stats').innerHTML = [
    [s.total, 'Objectifs'],
    [s.active, 'En cours'],
    [s.done, 'Terminés'],
    [s.overdue, 'En retard'],
    [`${s.tasksDone}/${s.tasksTotal}`, 'Tâches accomplies'],
    [`${s.avgProgress} %`, 'Progression moyenne'],
  ].map(([value, label]) => `
    <div class="stat"><span class="stat-value">${value}</span>
    <span class="stat-label">${label}</span></div>`).join('');

  renderCategoryBreakdown(goals);
  renderUpcoming(goals);
}

function renderCategoryBreakdown(goals) {
  const el = document.getElementById('category-breakdown');
  if (!goals.length) {
    el.innerHTML = '<p class="hint">Aucune catégorie pour le moment.</p>';
    return;
  }
  const byCategory = new Map();
  for (const goal of goals) {
    const list = byCategory.get(goal.category) || [];
    list.push(goalProgress(goal));
    byCategory.set(goal.category, list);
  }
  el.innerHTML = [...byCategory.entries()]
    .sort((a, b) => a[0].localeCompare(b[0], 'fr'))
    .map(([category, values]) => {
      const avg = Math.round(values.reduce((a, b) => a + b, 0) / values.length);
      return `<div class="bar-row">
        <span>${escapeHtml(category)}</span>
        <span class="bar-track"><span class="bar-fill" style="display:block;width:${avg}%"></span></span>
        <span>${avg} %</span>
      </div>`;
    }).join('');
}

function renderUpcoming(goals) {
  const el = document.getElementById('upcoming-list');
  const upcoming = goals
    .filter((g) => g.status !== 'done' && g.deadline)
    .sort((a, b) => a.deadline.localeCompare(b.deadline))
    .slice(0, 6);
  if (!upcoming.length) {
    el.innerHTML = '<li class="hint">Aucune échéance définie.</li>';
    return;
  }
  el.innerHTML = upcoming.map((g) => {
    const days = daysUntil(g.deadline);
    const label = days < 0 ? `en retard de ${-days} j` : days === 0 ? "aujourd'hui" : `dans ${days} j`;
    return `<li class="${days < 0 ? 'overdue' : ''}">
      ${escapeHtml(g.title)} — ${formatDate(g.deadline)} (${label})</li>`;
  }).join('');
}
