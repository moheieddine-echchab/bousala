// État de l'application et persistance locale (localStorage).
// Aucune donnée ne quitte le navigateur : pas de serveur, pas de compte.

import { clampPercent } from './utils.js';

const STORAGE_KEY = 'bousala.v1';

export function emptyState() {
  return { version: 1, goals: [], reviews: [] };
}

let state = load();

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyState();
    const parsed = JSON.parse(raw);
    return normalize(parsed);
  } catch {
    return emptyState();
  }
}

/** Valide et normalise un objet d'état (chargement ou import). */
export function normalize(data) {
  if (!data || typeof data !== 'object') throw new Error('Format invalide.');
  const goals = Array.isArray(data.goals) ? data.goals : [];
  const reviews = Array.isArray(data.reviews) ? data.reviews : [];
  return {
    version: 1,
    goals: goals.filter((g) => g && typeof g.title === 'string').map(normalizeGoal),
    reviews: reviews.filter((r) => r && typeof r.week === 'string').map((r) => ({
      id: String(r.id || Math.random().toString(36).slice(2)),
      week: r.week,
      rating: Math.max(1, Math.min(5, Number(r.rating) || 3)),
      wins: String(r.wins || ''),
      obstacles: String(r.obstacles || ''),
      focus: String(r.focus || ''),
      createdAt: String(r.createdAt || ''),
    })),
  };
}

function normalizeItem(item) {
  return {
    id: String(item?.id || Math.random().toString(36).slice(2)),
    title: String(item?.title || ''),
    done: Boolean(item?.done),
    due: typeof item?.due === 'string' ? item.due : '',
  };
}

function normalizeGoal(g) {
  return {
    id: String(g.id || Math.random().toString(36).slice(2)),
    title: g.title,
    description: String(g.description || ''),
    category: String(g.category || 'Sans catégorie'),
    deadline: typeof g.deadline === 'string' ? g.deadline : '',
    status: ['active', 'paused', 'done'].includes(g.status) ? g.status : 'active',
    priority: ['low', 'medium', 'high'].includes(g.priority) ? g.priority : 'medium',
    createdAt: String(g.createdAt || ''),
    milestones: (Array.isArray(g.milestones) ? g.milestones : []).map(normalizeItem),
    tasks: (Array.isArray(g.tasks) ? g.tasks : []).map(normalizeItem),
  };
}

export function getState() {
  return state;
}

export function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function replaceState(next) {
  state = normalize(next);
  save();
}

export function clearState() {
  state = emptyState();
  localStorage.removeItem(STORAGE_KEY);
}

/** Progression d'un objectif : jalons + tâches cochés, sinon statut. */
export function goalProgress(goal) {
  const items = [...goal.milestones, ...goal.tasks];
  if (items.length === 0) return goal.status === 'done' ? 100 : 0;
  const done = items.filter((i) => i.done).length;
  return clampPercent((done / items.length) * 100);
}

export function categories() {
  return [...new Set(state.goals.map((g) => g.category).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'fr'));
}
