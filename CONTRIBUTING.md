# Contribuer à Bousala

Merci de votre intérêt ! Bousala est volontairement simple : HTML, CSS et
JavaScript vanilla en modules ES, **sans dépendance ni étape de compilation**.
Toute contribution doit préserver cette simplicité.

## Principes du projet

1. **Local d'abord** — aucune donnée ne quitte le navigateur, pas de compte,
   pas de traqueur, pas d'appel réseau.
2. **Zéro dépendance** — pas de framework, pas de bibliothèque externe.
3. **Générique** — l'application ne contient aucune donnée personnelle ; les
   exemples sont toujours fictifs et signalés comme tels.
4. **Accessible** — HTML sémantique, libellés explicites, navigation au
   clavier, contrastes suffisants en thèmes clair et sombre.

## Mettre en place l'environnement

```bash
git clone <url-du-depot>
cd bousala
python3 -m http.server 8000
# ouvrir http://localhost:8000
```

## Avant de proposer une modification

- Vérifiez la syntaxe de chaque fichier JavaScript modifié :
  `node --check js/<fichier>.js`
- Testez manuellement : création d'un objectif, jalons/tâches, revue
  hebdomadaire, export puis réimport, chargement des données de démonstration,
  effacement complet.
- Vérifiez l'affichage en thème sombre et sur une largeur mobile (~375 px).
- Mettez à jour `CHANGELOG.md` (section « Non publié ») et la documentation
  si le comportement change.

## Style de code

- Modules ES avec une responsabilité claire par fichier (voir
  `docs/architecture.md`).
- Commentaires et textes d'interface en français.
- Échappez toujours le contenu utilisateur injecté dans le HTML
  (`escapeHtml` de `js/utils.js`).
- Préférez les événements `bousala:changed` pour déclencher un nouveau rendu
  plutôt que des appels croisés entre modules.

## Signaler un problème ou proposer une idée

Ouvrez une *issue* en décrivant : le navigateur et sa version, les étapes pour
reproduire, le résultat obtenu et le résultat attendu. N'incluez jamais de
sauvegarde JSON contenant vos données personnelles dans une issue publique.

## Licence

En contribuant, vous acceptez que votre contribution soit publiée sous la
licence MIT du projet.
