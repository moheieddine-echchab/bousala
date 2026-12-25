# Architecture de Bousala

## Vue d'ensemble

Bousala est une application monopage en **HTML/CSS/JavaScript vanilla**,
découpée en modules ES natifs. Il n'y a ni framework, ni bundler, ni
dépendance : les fichiers sont servis tels quels par n'importe quel serveur
statique.

```
index.html ──► js/app.js ──► modules métier ──► js/store.js ──► localStorage
                    ▲               │
                    └── événement « bousala:changed » (nouveau rendu)
```

## Modules

| Fichier | Responsabilité |
| --- | --- |
| `js/app.js` | Point d'entrée : initialise les modules, branche les boutons globaux, orchestre le rendu. |
| `js/store.js` | État unique, chargement/sauvegarde `localStorage`, normalisation et validation, calcul de progression. |
| `js/goals.js` | Cartes d'objectifs, recherche/filtres/tri, formulaire de création et d'édition. |
| `js/detail.js` | Panneau jalons + tâches d'un objectif. |
| `js/dashboard.js` | Indicateurs, progression par catégorie, échéances. |
| `js/review.js` | Revue hebdomadaire et historique. |
| `js/transfer.js` | Export/import JSON, effacement complet. |
| `js/demo.js` | Jeu de données fictives de démonstration. |
| `js/utils.js` | Dates, identifiants, échappement HTML, notifications, libellés. |

Les modules ne s'appellent presque jamais entre eux : après une mutation de
l'état, ils émettent `document.dispatchEvent(new CustomEvent('bousala:changed'))`
et `app.js` relance le rendu complet. L'application est assez petite pour que
ce rendu intégral reste instantané et beaucoup plus simple à raisonner.

## Format des données

Clé `localStorage` : `bousala.v1`. Le même format sert à l'export/import JSON.

```json
{
  "version": 1,
  "goals": [
    {
      "id": "…",
      "title": "Courir un semi-marathon",
      "description": "…",
      "category": "Santé",
      "deadline": "2027-04-25",
      "status": "active",
      "priority": "high",
      "createdAt": "2026-12-25",
      "milestones": [{ "id": "…", "title": "…", "done": false, "due": "" }],
      "tasks": [{ "id": "…", "title": "…", "done": true, "due": "2026-12-27" }]
    }
  ],
  "reviews": [
    {
      "id": "…", "week": "2026-12-21", "rating": 4,
      "wins": "…", "obstacles": "…", "focus": "…", "createdAt": "2026-12-25"
    }
  ]
}
```

- `status` ∈ `active | paused | done` ; `priority` ∈ `low | medium | high`.
- Les dates sont au format ISO `AAAA-MM-JJ` (chaîne vide si absente).
- À l'import, `normalize()` dans `store.js` valide et complète chaque champ :
  un fichier partiellement incorrect ne casse pas l'application, et les
  entrées sans titre sont écartées.

## Progression

`goalProgress()` = éléments cochés / (jalons + tâches), en pourcentage.
Sans aucun élément, la progression vaut 100 % si le statut est « terminé »,
0 % sinon. Tous les éléments ont le même poids : c'est un choix assumé de
simplicité, documenté dans le README.

## Sécurité et vie privée

- Aucune requête réseau après le chargement initial des fichiers statiques.
- Tout contenu saisi par l'utilisateur est échappé (`escapeHtml`) avant
  insertion dans le DOM.
- L'import demande confirmation avant de remplacer les données existantes ;
  un fichier illisible laisse l'état inchangé.

## Évolutions possibles

- Pondération des jalons, étiquettes multiples, graphiques d'historique.
- Rappels via l'API Notifications (opt-in uniquement).
- Synchronisation chiffrée de bout en bout — uniquement si elle reste
  optionnelle et ne compromet pas le principe « local d'abord ».
