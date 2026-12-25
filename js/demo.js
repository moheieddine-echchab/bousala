// Données de démonstration entièrement fictives, chargées uniquement
// lorsque l'utilisateur clique sur le bouton prévu à cet effet.

import { addDaysISO, todayISO, uid } from './utils.js';

function item(title, done, dueDays) {
  return { id: uid(), title, done, due: dueDays == null ? '' : addDaysISO(dueDays) };
}

export function demoState() {
  return {
    version: 1,
    goals: [
      {
        id: uid(),
        title: 'Courir un semi-marathon',
        description: 'Exemple fictif : passer de 5 km à 21 km en quatre mois, sans blessure.',
        category: 'Santé',
        deadline: addDaysISO(120),
        status: 'active',
        priority: 'high',
        createdAt: todayISO(),
        milestones: [
          item('Courir 10 km sans s\'arrêter', true),
          item('Courir 15 km', false),
          item('Simulation complète 21 km', false),
        ],
        tasks: [
          item('Sortie longue du dimanche', true, 2),
          item('Séance de fractionné', false, 4),
          item('Choisir des chaussures adaptées', false, 10),
        ],
      },
      {
        id: uid(),
        title: 'Apprendre les bases de la photographie',
        description: 'Exemple fictif : comprendre l\'exposition et composer une série de dix images.',
        category: 'Apprentissage',
        deadline: addDaysISO(60),
        status: 'active',
        priority: 'medium',
        createdAt: todayISO(),
        milestones: [
          item('Maîtriser ouverture, vitesse et sensibilité', true),
          item('Première série de dix images', false),
        ],
        tasks: [
          item('Lire un chapitre sur la lumière', true, 1),
          item('Sortie photo au lever du soleil', false, 6),
        ],
      },
      {
        id: uid(),
        title: 'Constituer une épargne de précaution',
        description: 'Exemple fictif : mettre de côté un montant fixe chaque mois.',
        category: 'Finances personnelles',
        deadline: addDaysISO(180),
        status: 'paused',
        priority: 'medium',
        createdAt: todayISO(),
        milestones: [item('Premier palier atteint', true), item('Objectif final atteint', false)],
        tasks: [item('Programmer un virement mensuel', true, 3)],
      },
      {
        id: uid(),
        title: 'Lire douze livres cette année',
        description: 'Exemple fictif : un livre par mois, genres variés.',
        category: 'Culture',
        deadline: addDaysISO(300),
        status: 'active',
        priority: 'low',
        createdAt: todayISO(),
        milestones: [item('Six livres terminés', false)],
        tasks: [item('Terminer le livre en cours', false, 7)],
      },
    ],
    reviews: [
      {
        id: uid(),
        week: todayISO(),
        rating: 4,
        wins: 'Exemple fictif : trois séances de course et un chapitre terminé.',
        obstacles: 'Exemple fictif : une semaine chargée, peu de temps le soir.',
        focus: 'Exemple fictif : protéger deux créneaux fixes dans l\'agenda.',
        createdAt: todayISO(),
      },
    ],
  };
}
