# Grille de tests — E-Scooter World

Cette grille suit les tests réellement effectués. Ne cochez une ligne qu'après avoir exécuté le test et observé le résultat.

## Vérifications automatiques

| Test | Méthode | État |
| --- | --- | --- |
| Syntaxe du module JavaScript | GitHub Actions : `node --input-type=module --check < src/main.js` | Ajouté au workflow ; résultat à confirmer après exécution |
| Présence de la source | Étape de préparation Pages | Présente dans le workflow |
| Construction de l'archive | Étape ZIP de GitHub Actions | À confirmer sur la dernière exécution |
| Déploiement GitHub Pages | Étape Configure / Upload / Deploy Pages | En attente de confirmation sur la dernière exécution |

## Tests manuels de conduite

| Test | Procédure | État |
| --- | --- | --- |
| Démarrage | Cliquer sur Jouer, vérifier que le HUD apparaît | À exécuter |
| Accélération | Maintenir W / flèche haut, observer une accélération progressive | À exécuter |
| Relâchement | Relâcher l'accélérateur et vérifier une décélération douce | À exécuter |
| Freinage | Freiner depuis plusieurs vitesses et vérifier le feu arrière | À exécuter |
| Marche arrière | Maintenir le frein à l'arrêt selon les commandes actuelles | À exécuter |
| Virage gauche/droite | Tourner progressivement à faible et forte vitesse | À exécuter |
| Inclinaison | Vérifier l'inclinaison du châssis pendant les virages | À exécuter |
| Suspensions | Accélérer et freiner ; observer l'avant et l'arrière | À exécuter |
| Surface | Comparer la conduite sur route, trottoir et terrain hors chaussée | À exécuter |
| Obstacles | Approcher bâtiments, arbres, voitures et mobilier | À exécuter |
| Caméras | Appuyer sur C et utiliser le bouton de caméra | À exécuter |
| Pause | Appuyer sur Échap puis reprendre | À exécuter |
| Perte de focus | Changer d'onglet pendant une balade, vérifier la pause automatique | À exécuter |
| Garage | Ouvrir le garage et changer la couleur | À exécuter |
| Paramètres | Modifier qualité, son et vibration | À exécuter |
| Mini-carte | Rouler et vérifier la position / orientation du marqueur | À exécuter |

## Matrice appareils

| Appareil / entrée | Vérification | État |
| --- | --- | --- |
| PC — clavier et souris | Toutes les commandes et redimensionnements | À exécuter |
| PC — manette | Accélération, freinage, direction, déconnexion | À exécuter |
| Téléphone — tactile | Commandes tactiles, rotation, encoches, portrait/paysage | À exécuter |
| Tablette — tactile | HUD et commandes aux deux orientations | À exécuter |
| Appareil modeste | Qualité basse et stabilité | À exécuter |

## Règles de validation

- Ne jamais transformer « code écrit » en « test réussi ».
- Consigner les bugs avec étapes de reproduction.
- Refaire la batterie de régression après chaque changement du moteur, des contrôles ou de l'interface.
- Comparer des captures du même emplacement et du même cadrage pour mesurer les améliorations visuelles.
- Vérifier le site effectivement publié, pas seulement le résultat local.
