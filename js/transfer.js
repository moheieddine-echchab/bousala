// Export / import JSON : sauvegarde, transfert entre appareils, restauration.

import { clearState, getState, replaceState } from './store.js';
import { toast, todayISO } from './utils.js';

export function exportJSON() {
  const blob = new Blob([JSON.stringify(getState(), null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `bousala-sauvegarde-${todayISO()}.json`;
  link.click();
  URL.revokeObjectURL(url);
  toast('Sauvegarde exportée.');
}

export async function importJSON(file) {
  try {
    const text = await file.text();
    const data = JSON.parse(text);
    if (!confirm('Importer cette sauvegarde remplacera les données actuelles. Continuer ?')) return;
    replaceState(data);
    toast('Sauvegarde importée.');
    document.dispatchEvent(new CustomEvent('bousala:changed'));
  } catch {
    toast('Fichier invalide : import annulé, vos données sont inchangées.');
  }
}

export function initTransfer() {
  document.getElementById('btn-export').addEventListener('click', exportJSON);
  document.getElementById('input-import').addEventListener('change', (event) => {
    const [file] = event.target.files;
    if (file) importJSON(file);
    event.target.value = '';
  });
  document.getElementById('btn-clear').addEventListener('click', () => {
    if (!confirm('Tout effacer ? Pensez à exporter une sauvegarde avant.')) return;
    clearState();
    toast('Toutes les données ont été effacées.');
    document.dispatchEvent(new CustomEvent('bousala:changed'));
  });
}
