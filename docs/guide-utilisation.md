# Guide d'utilisation de Bousala

## 1. Premier lancement

Au premier lancement, Bousala affiche un état vide. Deux possibilités :

- **« Créer mon premier objectif »** pour partir de zéro ;
- **« Explorer avec des données fictives »** pour découvrir l'interface avec
  des exemples inventés (course à pied, photographie, épargne, lecture).
  Vous pourrez tout effacer ensuite dans la section « Vos données ».

## 2. Créer un bon objectif

Un objectif efficace est **précis, daté et découpable** :

| Champ | Conseil |
| --- | --- |
| Titre | Un verbe et un résultat mesurable : « Courir un semi-marathon ». |
| Description | Le « pourquoi » : c'est lui qui vous fera tenir les semaines difficiles. |
| Catégorie | Libre : créez les vôtres (Santé, Travail, Apprentissage…). Elles alimentent le tableau de bord. |
| Échéance | Réaliste mais engageante. Les retards sont signalés en rouge. |
| Priorité | Réservez « haute » à un ou deux objectifs à la fois. |

## 3. Jalons et tâches

Cliquez sur **« Jalons & tâches »** sur une carte :

- les **jalons** sont les grandes étapes (« Courir 10 km », puis 15 km…) ;
- les **tâches** sont les prochaines actions concrètes, datées si besoin
  (« Séance de fractionné », jeudi).

Cochez les éléments au fur et à mesure : la barre de progression et le
tableau de bord se mettent à jour immédiatement.

## 4. Tableau de bord

Il résume : objectifs totaux, en cours, terminés, en retard, tâches
accomplies, progression moyenne, progression par catégorie et prochaines
échéances. C'est votre point de contrôle rapide, à consulter chaque matin ou
chaque lundi.

## 5. Retrouver un objectif

La barre de filtres combine recherche plein texte, catégorie, statut et tri
(échéance, création, progression, priorité). Les filtres se combinent entre
eux ; videz-les pour tout réafficher.

## 6. Revue hebdomadaire

Une fois par semaine, cinq minutes suffisent :

1. **Réussites** — ce qui a réellement avancé (pas seulement ce qui était prévu).
2. **Obstacles** — ce qui a freiné, sans jugement : c'est une donnée, pas un reproche.
3. **Priorité suivante** — une seule, claire et réaliste.
4. **Note de 1 à 5** — pour suivre la tendance sur plusieurs semaines.

L'historique reste consultable sous le formulaire.

## 7. Sauvegarder et transférer

- **Exporter (JSON)** télécharge une sauvegarde complète datée.
- **Importer** restaure une sauvegarde (après confirmation) : pratique pour
  changer d'ordinateur ou de navigateur.
- **Tout effacer** supprime définitivement les données de cet appareil.

> ⚠️ Vos données vivent dans le navigateur. Effacer les données du site,
> changer de navigateur ou réinstaller le système sans sauvegarde exportée
> signifie tout perdre. Exportez régulièrement, par exemple chaque semaine
> après votre revue.

## Questions fréquentes

**Faut-il un compte ?** Non, jamais.

**Mes données partent-elles sur un serveur ?** Non : aucun envoi réseau.

**Puis-je l'utiliser sur mon téléphone ?** Oui, l'interface est responsive ;
servez les fichiers sur un hébergement statique ou un serveur local, puis
ouvrez la page dans le navigateur du téléphone. Pensez à exporter/importer
pour transférer vos données entre appareils.

**Pourquoi la page ne s'ouvre-t-elle pas en double-cliquant le fichier ?**
Les modules JavaScript exigent un serveur HTTP : lancez
`python3 -m http.server 8000` dans le dossier, puis ouvrez
`http://localhost:8000`.
