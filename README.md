# 🧭 Bousala — Boussole d'objectifs

**Bousala** est une application web libre et gratuite pour définir vos propres
objectifs, les décomposer en jalons et en tâches, suivre votre progression et
faire le point chaque semaine. Elle fonctionne **entièrement dans votre
navigateur** : aucun compte, aucun serveur, aucune donnée envoyée où que ce
soit.

> *Bousala* signifie « boussole » en arabe (بوصلة) : un cap, et un moyen de
> vérifier régulièrement que l'on avance dans la bonne direction.

## Fonctionnalités

- **Objectifs sur mesure** — titre, description, catégorie libre (vous créez
  les vôtres : Santé, Travail, Apprentissage, Finances personnelles…),
  échéance, statut (en cours / en pause / terminé) et priorité.
- **Jalons et tâches** — chaque objectif se décompose en grandes étapes
  (jalons) et en actions concrètes datées (tâches). La progression est
  calculée automatiquement à partir des éléments cochés.
- **Tableau de bord** — nombre d'objectifs, retards, tâches accomplies,
  progression moyenne, progression par catégorie et prochaines échéances.
- **Recherche, filtres et tri** — par texte, catégorie, statut ; tri par
  échéance, date de création, progression ou priorité.
- **Revue hebdomadaire** — réussites, obstacles, priorité de la semaine
  suivante et note de 1 à 5, avec historique consultable.
- **Données 100 % locales** — tout est stocké dans le `localStorage` du
  navigateur. **Export / import JSON** pour sauvegarder ou changer d'appareil.
- **Démarrage en douceur** — état vide guidé et bouton optionnel de
  **données de démonstration entièrement fictives** pour explorer l'interface.
- **Accessible et responsive** — thème clair/sombre automatique selon le
  système, navigation au clavier, mise en page adaptée au mobile.

## Démarrage rapide

Aucune installation, aucune dépendance, aucune étape de compilation.

```bash
git clone <url-du-depot>
cd bousala
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

> Les modules JavaScript (`type="module"`) exigent un serveur HTTP local :
> ouvrir `index.html` directement en `file://` ne fonctionnera pas dans la
> plupart des navigateurs. N'importe quel serveur statique convient
> (`npx serve`, hébergement statique, etc.).

## Comment ça marche

1. Créez un objectif avec une échéance réaliste.
2. Ouvrez « Jalons & tâches » et décomposez-le : d'abord les grandes étapes,
   puis les prochaines actions concrètes.
3. Cochez au fur et à mesure ; le tableau de bord se met à jour tout seul.
4. Chaque semaine, remplissez la revue hebdomadaire et fixez **une** priorité.
5. Exportez régulièrement une sauvegarde JSON (bouton « Exporter »).

## Structure du projet

```
bousala/
├── index.html              Page unique de l'application
├── css/
│   ├── main.css            Thème, mise en page
│   ├── components.css      Boutons, cartes, formulaires, barres
│   └── responsive.css      Écrans étroits, mouvement réduit
├── js/
│   ├── app.js              Point d'entrée, assemblage des modules
│   ├── store.js            État + persistance localStorage
│   ├── goals.js            Liste, filtres, formulaire d'objectif
│   ├── detail.js           Jalons et tâches d'un objectif
│   ├── dashboard.js        Statistiques et échéances
│   ├── review.js           Revue hebdomadaire
│   ├── transfer.js         Export / import JSON, effacement
│   ├── demo.js             Données fictives de démonstration
│   └── utils.js            Dates, échappement HTML, notifications
├── docs/
│   ├── architecture.md     Choix techniques et format des données
│   └── guide-utilisation.md Guide pas à pas
├── CHANGELOG.md
├── CONTRIBUTING.md
└── LICENSE                 MIT
```

## Vie privée

- Aucun compte, aucun traqueur, aucune requête réseau après le chargement.
- Vos données vivent uniquement dans votre navigateur, sur votre appareil.
- L'export JSON est un fichier ordinaire : conservez-le où vous voulez.
- Effacer les données du site dans le navigateur efface aussi Bousala :
  pensez à exporter avant.

## Limites connues

- Pas de synchronisation entre appareils (utilisez l'export/import).
- Pas de notifications ni de rappels.
- La progression suppose que jalons et tâches ont tous le même poids.

## Contribuer

Les contributions sont bienvenues : voir [CONTRIBUTING.md](CONTRIBUTING.md).

## Licence

[MIT](LICENSE) — libre d'utilisation, de modification et de redistribution.
