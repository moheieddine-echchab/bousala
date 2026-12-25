// Point d'entrée de Bousala : assemblage des modules et premier rendu.

import { renderDashboard } from './dashboard.js';
import { demoState } from './demo.js';
import { initDetail, openDetail, renderDetail } from './detail.js';
import { initGoalForm, openGoalDialog, refreshCategoryControls, renderGoals, setDetailHandler } from './goals.js';
import { initReviewForm, renderReviews } from './review.js';
import { getState, replaceState } from './store.js';
import { initTransfer } from './transfer.js';
import { toast } from './utils.js';

function renderAll() {
  refreshCategoryControls();
  renderDashboard();
  renderGoals();
  renderDetail();
  renderReviews();
}

function loadDemo() {
  if (getState().goals.length &&
      !confirm('Charger les données de démonstration remplacera vos données actuelles. Continuer ?')) {
    return;
  }
  replaceState(demoState());
  toast('Données fictives de démonstration chargées.');
  renderAll();
}

setDetailHandler(openDetail);
initGoalForm();
initDetail();
initReviewForm();
initTransfer();

document.getElementById('btn-new-goal').addEventListener('click', () => openGoalDialog());
document.getElementById('btn-empty-new').addEventListener('click', () => openGoalDialog());
document.getElementById('btn-demo').addEventListener('click', loadDemo);
document.getElementById('btn-empty-demo').addEventListener('click', loadDemo);
document.addEventListener('bousala:changed', renderAll);

renderAll();
