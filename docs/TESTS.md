# Grille de tests — E-Scooter World

Cette grille distingue les vérifications automatiques réellement exécutées des essais qui nécessitent un navigateur ou un appareil. Ne cochez une ligne manuelle qu'après avoir observé le résultat.

## Vérifications automatiques

| Test | Méthode | État |
| --- | --- | --- |
| Syntaxe du moteur | `node --input-type=module --check < src/main.js` | Présent dans GitHub Actions |
| Syntaxe du module de progression | `node --check src/gameplay/progression.mjs` | Présent dans GitHub Actions |
| Boucle de rendu 3D | Test d'intégrité vérifiant le delta de frame transmis à la caméra, l'appel renderer.render et la continuation de requestAnimationFrame | Ajouté pour prévenir le bug d'écran 3D invisible |
| Profil, sauvegarde et normalisation | `node --test tests/*.test.mjs` | Suite de tests présente ; résultat à vérifier après le prochain workflow |
| Achats, missions, progression et remappage | Tests unitaires Node.js | Suite de tests présente ; résultat à vérifier après le prochain workflow |
| Intégrité de l'interface et des entrées | `tests/interface.test.mjs` | Ajouté ; résultat à vérifier après le prochain workflow |
| Préparation de l'archive et déploiement Pages | GitHub Actions | À confirmer sur la prochaine exécution |

## Tests manuels de conduite

| Test | Procédure | État |
| --- | --- | --- |
| Démarrage | Cliquer sur Jouer, vérifier que le HUD apparaît et que la scène 3D reste visible | À exécuter |
| Accélération et relâchement | Maintenir W / flèche haut, relâcher et vérifier une décélération progressive | À exécuter |
| Freinage et marche arrière | Freiner depuis plusieurs vitesses, vérifier le feu arrière puis la marche arrière à l'arrêt | À exécuter |
| Virage et inclinaison | Tourner à gauche/droite à différentes vitesses et observer le châssis | À exécuter |
| Suspensions et tangage | Accélérer et freiner ; observer l'avant et l'arrière sans oscillations excessives | À exécuter |
| Wheelie virtuel | Maintenir Espace en accélérant à vitesse suffisante ; vérifier relèvement progressif, statut HUD et retour à plat au relâchement | À exécuter |\n| Wheelie tactile | Maintenir le bouton ÉQUILIBRE sur téléphone/tablette ; vérifier le relâchement au pointerup/cancel | À exécuter |\n| Saut virtuel | Maj ou bouton SAUT ; vérifier impulsion, arc de gravité et retour au sol, sans relancement tant que le bouton est maintenu | À exécuter |\n| Posture du pilote | Accélérer, freiner et tourner ; vérifier inclinaison progressive et stabilité des bras/guidon | À exécuter |\n| Caméra cockpit | Vérifier route visible, regard plus éloigné et vibrations discrètes, sans inconfort | À exécuter |
| Cycle jour/nuit et feux | Observer ciel, luminosité, lampadaires et phare du scooter pendant plusieurs heures du cycle | À exécuter |
| Paramètres en balade | Ouvrir les options depuis le HUD, modifier les réglages, fermer avec REPRENDRE et confirmer que la conduite repart | À exécuter |
| Ouverture des panneaux | Depuis le menu, ouvrir Garage puis Missions et vérifier qu'ils ne se superposent pas ; démarrer ensuite une balade | À exécuter |
| Retour au menu pendant course | Lancer une course puis quitter au menu ; vérifier que les arches et le chrono se masquent et ne reviennent pas | À exécuter |
| Manette analogique | Vérifier zone morte du stick, accélération/frein et nouveaux boutons wheelie/saut | À exécuter |\n| Compteur gradué | Vérifier vitesse numérique en km/h et repères 0/25/50/75/100 | À exécuter |\n| Adhérence | Comparer les virages sur route et surface moins adhérente ; vérifier que le glissement reste contrôlable | À exécuter |
| Surface et obstacles | Comparer route, trottoir, terrain hors chaussée et collisions contre les obstacles | À exécuter |
| Première personne | Vérifier le point de vue au niveau du pilote, la visibilité du guidon et du tableau de bord, et l'absence de bascule extérieure | À exécuter |
| Regard PC | Faire glisser la souris sur la scène, désactiver le regard avec le bouton, puis ouvrir et sélectionner des quêtes | À exécuter |
| Regard mobile | Faire glisser un doigt sur la scène et vérifier que les boutons tactiles de conduite restent indépendants | À exécuter |
| Pause et reprise | Appuyer sur Échap, le bouton pause, puis reprendre | À exécuter |
| Perte de focus | Changer d'onglet pendant une balade ; vérifier pause et remise à zéro des entrées | À exécuter |
| Garage et catalogue | Acheter un modèle accessible, le sélectionner, changer sa couleur et recharger | À exécuter |
| Missions | Accepter, annuler, terminer une mission de visite et une mission de distance | À exécuter |
| Profil local | Recharger le navigateur et vérifier crédits, XP, modèle, couleur et commandes | À exécuter |
| Paramètres | Modifier qualité, son, vibration et vérifier leur persistance | À exécuter |
| Mini-carte et HUD | Rouler et vérifier position, orientation, horloge, batterie et vitesse | À exécuter |

## Contrôle visuel du design

| Test | Procédure | État |
| --- | --- | --- |
| Cohérence graphique | Comparer menu, garage, catalogue, missions, paramètres, HUD et pause : palette, rayons, bordures, ombres et typographie | À exécuter |
| Finition premium | Vérifier que chaque écran semble abouti, élégant et cohérent, sans élément générique, provisoire ou mal aligné | À exécuter |
| Cohésion 3D / interface | Comparer couleurs, matériaux, éclairage, enseignes, HUD et ambiance générale dans la même scène | À exécuter |
| Hiérarchie et lisibilité | Vérifier que vitesse, batterie, mission, crédits et boutons restent immédiatement lisibles | À exécuter |
| États des commandes | Vérifier focus clavier, survol souris, appui tactile, sélection et désactivation | À exécuter |
| Réduction des animations | Activer « réduire les animations » dans le système et vérifier l'interface | À exécuter |
| Mobile et tablette | Vérifier que le design reste cohérent sans éléments coupés ou qui se chevauchent | À exécuter |

## Remappage clavier

| Test | Procédure | État |
| --- | --- | --- |
| Modifier une touche | Cliquer sur une action, appuyer sur une touche valide et tester la conduite | À exécuter |
| Refuser les conflits | Affecter une touche déjà attribuée à une autre action | À exécuter |
| Annuler la capture | Cliquer sur une action puis appuyer sur Échap | À exécuter |
| Perte de focus | Démarrer une capture, changer d'onglet et revenir | À exécuter |
| Persistance | Modifier une touche, recharger puis vérifier le choix | À exécuter |
| Réinitialiser | Rétablir les touches par défaut et vérifier WASD, flèches, C et Échap | À exécuter |

## Matrice appareils

| Appareil / entrée | Vérification | État |
| --- | --- | --- |
| PC — clavier et souris | Toutes les commandes, paramètres et redimensionnements | À exécuter |
| PC — manette | Accélération, freinage, direction, déconnexion | À exécuter |
| Téléphone — tactile | Quatre boutons de conduite, pause, relâchement et plusieurs doigts ; vérifier la vue première personne | À exécuter |
| Téléphone — portrait/paysage | Zones sûres, tailles des commandes, HUD et mini-carte | À exécuter |
| Tablette — tactile | Tailles des commandes et HUD aux deux orientations | À exécuter |
| Petit écran tactile | Vérifier qu'aucun groupe de commandes ne déborde ou ne se chevauche | À exécuter |
| Appareil modeste | Qualité basse et stabilité | À exécuter |

## Règle de conservation et de non-régression

Avant chaque livraison, comparer la liste des fonctions et éléments visuels existants avec la version modifiée. Le menu, le garage, le catalogue, les missions, le profil local, les touches, les commandes tactiles, la manette, les couleurs, la caméra, le HUD, la mini-carte, le cycle jour/nuit, l'audio, les piétons, les bâtiments et les routes ne doivent pas disparaître par effet secondaire.

Toute suppression doit être justifiée, annoncée et compensée. Si une fonction existante échoue après modification, corriger la régression avant de poursuivre.

Les tests structurels et unitaires ne remplacent pas les essais réels dans un navigateur. Une présence correcte des jetons CSS prouve uniquement que le système de style existe ; elle ne prouve pas à elle seule que le résultat est beau ou bien composé. Les essais visuels comparatifs sur PC, téléphone et tablette restent marqués « À exécuter » tant qu'ils n'ont pas été observés.

## Règles de validation

- Ne jamais transformer « code écrit » en « test réussi ».
- Consigner les bugs avec étapes de reproduction.
- Refaire la batterie de régression après chaque changement du moteur, des contrôles ou de l'interface.
- Comparer des captures du même emplacement et du même cadrage pour mesurer les améliorations visuelles.
- Vérifier le site effectivement publié, pas seulement le résultat local.
