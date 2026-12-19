## 0.6.9 — Cockpit scooter enrichi (branche de travail, non publiée)

- Ajout de deux rétroviseurs 3D assortis : tiges métalliques, boîtiers arrondis et surfaces réfléchissantes.
- Ajout d'un test de régression qui vérifie la présence des deux éléments de construction du rétroviseur.
- Cette amélioration visuelle est un modèle procédural stylisé ; elle reste à valider en vue cockpit et à pied dans le navigateur.

## 0.6.1 — 19 décembre 2026 (branche de travail, non publiée)

### Audit de l'interface et correctifs de navigation
- Version visible du menu mise à jour pour refléter la branche de développement, sans modifier la version publique.
- Garage et missions du menu principal ne se superposent plus ; le garage est rafraîchi lorsqu'il est ouvert depuis la pause.
- Les options ouvertes depuis le HUD mettent maintenant la conduite en pause et proposent une commande « REPRENDRE » explicite.
- Fermeture des options et retour au menu masquent le bouton de reprise et nettoient les états de session.
- Le retour au menu annule l'affichage de la course, masque les arches et remet le chrono à zéro visuellement.
- Les commandes maintenues et l'accumulateur physique sont réinitialisés à la pause, à la reprise et au début d'une nouvelle balade pour éviter les entrées coincées.

### Conduite, caméra et ambiance
- Suspension avant/arrière extraite dans un module testable ; transfert de charge au freinage/à l'accélération, ondulation de surface et posture wheelie.
- Contre-roll du casque relié explicitement aux meshes de tête du pilote.
- Caméra cockpit amortie par une interpolation exponentielle liée au delta de temps ; micro-bob réduit pour limiter les secousses excessives.
- Cycle jour/nuit retravaillé avec transition du ciel, variation plus douce de la lumière et activation des feux/lampadaires selon la luminosité.
- La mini-carte affiche maintenant un réseau routier et les blocs correspondant aux districts construits, dont le front de mer.
- Manette : zone morte de stick plus propre et boutons supplémentaires pour wheelie/saut.
- Les presets graphiques ajustent maintenant résolution, ombres, exposition et distance de brume ; le sélecteur applique le réglage sauvegardé au démarrage.
- Le bouton de mode vitesse mobile se synchronise avec le mode actif et la sélection du scooter.

### Tests et documentation
- Ajout de tests de suspension : limites, freinage, accélération, récupération et dt nul.
- Tests d'interface mis à jour pour vérifier modules de dynamique, caméra, cycle jour/nuit, manette, mini-carte, reset des entrées et bouton REPRENDRE.
- Grille manuelle enrichie : options en conduite, panneaux du menu, retour en course, manette et cycle lumineux.

**À valider :** CI sur le dernier commit, test réel en navigateur, captures de chaque écran et essais PC/tactile/manette. Cette branche n'est pas encore intégrée à `main` ni publiée sur Pages.

# E-Scooter World — changelog

## 0.6.0 — 19 décembre 2026 (branche de travail)

- Ajout d'un module de dynamique véhicule séparé du rendu : réponse de direction progressive et angle de braquage dépendant de la vitesse.
- Virage type vélo, saturation de l'adhérence, glissement latéral et récupération dépendante du grip de surface.
- Inclinaison du châssis calculée sur l'accélération latérale et limitée pour préserver une conduite stable.
- Intégration dans la boucle de conduite existante et tests unitaires dédiés.
- Ajout d'une feuille de route détaillée sur la dynamique, les suspensions, les animations du pilote, les collisions, l'audio et la validation multi-appareil.

# Journal des modifications — E-Scooter World

Toutes les modifications importantes du projet sont consignées ici.

## 0.5.0 — 19 décembre 2026 (intégration progressive)

- Wheelie avec équilibre de jeu, dosage des gaz, récupération et récompenses.
- Atelier du garage : moteur, batterie, pneus et freins sur trois niveaux, effets sur les réglages et sauvegarde des améliorations.
- Mission « Le front de mer » et GPS direct vers les objectifs de visite ou les jetons.
- Extension visuelle complète du front de mer et mini-carte routière détaillée à terminer et valider avant publication.


## 0.5.0 — 19 décembre 2026 (intégration progressive)

- Wheelie avec équilibre de jeu, dosage des gaz, récupération et récompenses.
- Atelier du garage : moteur, batterie, pneus et freins sur trois niveaux, effets sur les réglages et sauvegarde des améliorations.
- Mission « Le front de mer » et GPS direct vers les objectifs de visite ou les jetons.
- Extension visuelle complète du front de mer et mini-carte routière détaillée à terminer et valider avant publication.


## 0.4.15 — 19 décembre 2026

### Repérage de quartier dynamique
- Ajout d'un nom de quartier mis à jour en temps réel dans le HUD selon la position du joueur.
- Distinction du centre, de l'est et de l'ouest pour rendre l'exploration de la carte étendue plus lisible.
- Test de régression sur le marqueur de quartier.

## 0.4.14 — 19 décembre 2026

### Recharge interactive aux bornes
- Ajout de l'action de recharge configurable au clavier (R par défaut) et d'un bouton tactile.
- La recharge ne s'effectue qu'à proximité d'une borne, à l'arrêt, et met à jour HUD et compteur LCD.
- Ajout d'une borne près du parc Est et de tests de régression pour la proximité, la commande et l'interface.

## 0.4.13 — 19 décembre 2026

### Activités et collection du quartier Est
- Ajout de six jetons lumineux supplémentaires au quartier Est et à son parc, pour un total de 18 collectibles persistants.
- Badge de complétion mis à jour pour dépendre du catalogue complet plutôt que d'un nombre codé en dur.
- Ajout d'une mission de découverte du parc Est avec objectif de visite, récompense et progression persistante.
- Ajout de tests de régression pour les collectibles et la mission du nouveau secteur.

## 0.4.12 — 19 décembre 2026

### Extension urbaine : quartier Est
- Ajout d'un nouveau secteur résidentiel et commercial, relié au réseau existant par des avenues et intersections.
- Construction cohérente des routes, trottoirs, marquages et bâtiments, en conservant les couloirs de conduite dégagés.
- Ajout d'un parc de poche avec chemin piéton, bancs et arbres.
- Ajout d'un test de régression qui vérifie la présence et l'instanciation du quartier.
- Extension de carte encore limitée au prototype ; la ville ouverte complète est à construire par étapes.

## 0.4.10 — 19 décembre 2026

### Trois modes de vitesse et boost calibré
- Ajout des modes ECO, NORMAL et SPORT BOOST, sélectionnables depuis le HUD, au clavier (1/2/3) et par un bouton cyclique mobile.
- ECO réduit le plafond, l'accélération et la consommation ; NORMAL conserve le réglage standard ; SPORT ouvre un plafond de vitesse nettement supérieur à 50 km/h, accélère plus fort et vide la batterie plus rapidement.
- Plafond de vitesse, courbe d'accélération, jauge de vitesse et compteur cockpit s'adaptent au mode sélectionné.
- Le compteur 3D indique aussi le mode et la vitesse maximale du réglage.
- Ajout de tests de régression sur les trois profils et les commandes desktop/mobile.

## 0.4.9 — 19 décembre 2026

### Cockpit, arrêt et équilibre de conduite
- Remplacement du petit écran statique par un compteur LCD 3D animé affichant vitesse en km/h et batterie en direct, dans un boîtier de cockpit plus détaillé.
- Après un arrêt complet et un court délai, transition douce de la caméra vers une position à côté de la trottinette pour simuler la descente du pilote ; l'accélération fait remonter progressivement vers la vue cockpit.
- Wheelie de jeu plus progressif : seuil de vitesse, montée en charge, maintien de l'accélération et dosage de la commande d'équilibre, avec retour naturel de l'avant quand on relâche.
- Le châssis et la vue cockpit réagissent davantage à l'inclinaison de la roue avant levée.
- Tests d'interface enrichis pour le compteur LCD, la sortie à pied et la montée progressive du wheelie.

## 0.4.8 — 18 décembre 2026

### Exploration façon jeu d'aventure
- Ajout de 12 jetons urbains lumineux répartis dans les rues et lieux du quartier, avec animation, collecte en roulant et marqueurs sur la mini-carte.
- Récompenses persistantes par jeton : crédits et XP, sauvegarde dans le profil solo.
- Ajout de quatre badges de découverte : premier jeton, collectionneur, explorateur de la ville et belle balade.
- Nouvelle mission « La chasse aux jetons » : récupérer cinq objets de collection pour un bonus supplémentaire.
- Nouveau point d'intérêt : place urbaine avec fontaine et plantations ; nouvelle station de recharge décorative.
- Course urbaine à checkpoints : cinq portes à travers le quartier, retour au départ, chronomètre en direct, record personnel sauvegardé, récompense de crédits et XP, portes visibles en course.
- Interface de progression de collection et panneau de badges, adaptés aux écrans mobiles.
- Conservation du garage, des véhicules, des missions existantes, des réglages, du profil solo et des commandes.
- Tests automatiques de progression, collecte, récompenses, sauvegarde et interface ajoutés.
- Aucun compte en ligne ou multijoueur réel n'est introduit : cette version garde la progression locale.

## 0.4.7 — 18 décembre 2026

### Physique, posture et immersion renforcées
- Caméra cockpit surélevée et avancée, avec regard porté plus loin sur la route et micro-mouvements filtrés par l'accélération et la vitesse.
- Pilote virtuel avec posture progressive en virage, réaction au freinage/à l'accélération et à l'angle de wheelie.
- Direction visuelle de la fourche avant et rotation des roues raccordées à la simulation.
- Suspension et transfert de charge existants enrichis par le wheelie et un saut virtuel avec gravité.
- Wheelie de jeu : maintenir Espace et accélérer à vitesse suffisante.
- Petit saut virtuel : Maj gauche ou droite, ou bouton tactile SAUT, à vitesse suffisante.
- Compteur km/h avec graduations 0, 25, 50, 75 et 100 ; valeur calculée depuis la vitesse simulée.
- Commandes tactiles responsive pour ÉQUILIBRE et SAUT.
- Tests automatiques de non-régression ajoutés. Le ressenti et les visuels restent à valider manuellement dans le navigateur sur PC et appareils tactiles.
- Figures présentées uniquement comme mécaniques de simulation dans un jeu, pas comme consignes de conduite réelle.

## 0.4.7 — 18 décembre 2026

### Conduite plus vivante et figures en jeu
- Réponse progressive du mouvement de wheelie, limitée à une figure virtuelle contrôlée, avec relèvement visuel de la roue avant et retour naturel à l'assiette.
- Commande PC : maintenir Espace tout en accélérant ; la figure ne se déclenche qu'à une vitesse simulée suffisante et se relâche progressivement.
- Ajout d'une commande tactile ÉQUILIBRE pour téléphone et tablette.
- La simulation suit progressivement l'adhérence de surface et module le glissement latéral en virage.
- Réactions de suspension et de tangage enrichies par l'accélération, le freinage et le wheelie ; état de conduite informatif dans le HUD.
- Les commandes, menus, missions, garage, progression et vue cockpit existants sont conservés.
- Tests automatiques de présence du système et des entrées ajoutés ; essais visuels et de ressenti en navigateur restent à effectuer.

## 0.4.5 — 18 décembre 2026

### Regard libre à la première personne
- Ajout du regard libre en faisant glisser la souris sur la scène 3D sur ordinateur et le doigt sur mobile/tablette.
- Le bouton « REGARD : ON / SOURIS LIBRE » permet de désactiver ou réactiver ce mouvement à tout moment.
- Aucun verrouillage/capture du pointeur par le navigateur : les menus, les missions et les boutons restent cliquables.
- La vue reste en permanence à la première personne ; seul l'orientation du regard change, sans modifier la direction de déplacement du scooter.
- Ajout de tests de non-régression sur les événements de glissement, le bouton d'activation et l'absence de Pointer Lock.

### Vérification manuelle encore nécessaire
- Tester la rotation au glissement sur PC, téléphone et tablette, puis vérifier l'ouverture des missions et des réglages avec le regard activé et désactivé.

## 0.4.4 — 18 décembre 2026

### Vue immersive à la première personne
- La caméra est désormais verrouillée au poste de pilotage, à hauteur du conducteur, avec le guidon et le tableau de bord dans le champ de vision.
- La vue reste à la première personne dans le menu, pendant la conduite et lors des pauses ; aucune caméra extérieure ne peut être sélectionnée.
- Suppression du changement de caméra par touche, bouton HUD et bouton tactile. Les commandes de conduite et de pause restent configurables.
- La caméra accompagne légèrement l'inclinaison et les mouvements de suspension du scooter pour renforcer l'immersion.
- Les anciennes sauvegardes locales sont normalisées : l'ancienne touche de caméra est ignorée sans supprimer la progression.

### Vérification manuelle encore nécessaire
- Vérifier le cadrage du guidon et du tableau de bord, la visibilité de la route et les mouvements de caméra sur PC, téléphone et tablette.

## 0.4.3 — 18 décembre 2026

### Correctif critique de rendu
- Correction de la boucle d'animation : la caméra utilisait une variable `dt` inexistante alors que le temps de frame est stocké dans `frameDt`.
- Cette erreur interrompait l'animation avant `renderer.render(scene,camera)`, ce qui pouvait laisser le HUD visible sur une scène 3D absente.
- La caméra utilise maintenant le delta calculé pour la frame courante ; la boucle peut poursuivre le rendu.
- Ajout d'un test automatique qui vérifie le delta de frame, le rendu Three.js et la poursuite de l'animation.

### Vérification manuelle encore nécessaire
- Confirmer l'affichage du quartier et du scooter après « Prendre la route » dans le navigateur.
- Vérifier le mouvement de caméra, la conduite, la mini-carte et les panneaux HUD.
- Les tests automatiques ne remplacent pas cette vérification visuelle réelle.

## 0.4.2 — 18 décembre 2026

### Direction artistique et interface
- Renforcement du design system : surfaces premium, palette et jetons cohérents, rayons harmonisés, dégradés discrets et meilleure hiérarchie des panneaux.
- États de focus clavier plus visibles et transitions plus soignées pour boutons, cartes, swatches et commandes.
- Amélioration du rendu des cartes de garage et de missions, du HUD et des commandes tactiles.
- Prise en compte de la préférence système de réduction des animations.
- Ajustements de lisibilité et de taille des panneaux sur mobile, sans réécriture des écrans existants.

### Exigence de qualité visuelle
- Le design haut de gamme devient un critère non négociable : identité forte, finitions nettes, cohérence entre tous les écrans et harmonie entre la scène 3D et l'interface.
- Les améliorations graphiques doivent rester élégantes, utiles et lisibles, sans décoration excessive ni perte de performances.

### Validation
- Ajout de contrôles automatiques vérifiant la présence des jetons de design et des styles d'accessibilité.
- Ajout de critères manuels pour évaluer la finition premium, la cohérence 3D/interface et la qualité sur PC, téléphone et tablette.
- Les comparaisons visuelles dans les navigateurs et sur appareils réels restent à effectuer.

## 0.4.1 — 18 décembre 2026

### Corrections de contrôles
- Échap annule désormais clairement une capture de touche en cours au lieu de laisser le remappage bloqué.
- La capture clavier est annulée lorsque la fenêtre perd le focus ou que l'onglet est masqué.
- Les événements de répétition clavier ne valident pas plusieurs fois une même capture.
- Ajustement supplémentaire de la disposition tactile pour les petits téléphones et le mode paysage, sans remplacer les commandes existantes.

### Tests et documentation
- Correction des tests de progression : l'ordre attendu conserve le scooter de départ en première position.
- Correction du repli des raccourcis : une touche invalide ou en conflit restaure d'abord la touche par défaut de l'action concernée.
- Les tests des missions de niveau 2 utilisent maintenant un profil qui a réellement atteint ce niveau ; un test vérifie explicitement le verrouillage au niveau 1.
- Ajout d'une suite de tests d'intégrité vérifiant les identifiants HTML, les commandes tactiles, les actions de remappage et la présence des systèmes clés.
- Mise à jour du cahier des charges, de la grille de tests et du README pour refléter les fonctionnalités réellement présentes.
- Ajout des compteurs visibles de véhicules possédés et de missions terminées dans le garage ; le contrôle des sélecteurs HTML vérifie désormais leur présence.

### À vérifier manuellement
- Annulation d'une capture de touche avec Échap et perte de focus.
- Remappage, conflits, réinitialisation et persistance après rechargement.
- Commandes tactiles sur petits écrans et en mode paysage.
- Conduite et régression visuelle sur navigateurs et appareils réels.

Cette version ne certifie pas encore les essais manuels sur appareils physiques ; ils restent à exécuter.

## 0.4.0 — 18 décembre 2026

### Progression solo et commandes
- Ajout d'un profil local avec crédits, expérience, niveau, véhicules possédés, couleurs et paramètres.
- Ajout d'un catalogue initial de quatre modèles de trottinettes avec conditions de niveau, prix et réglages de conduite distincts.
- Ajout de missions de découverte et de distance avec récompenses et annulation.
- Ajout du remappage clavier des commandes principales, de la caméra et de la pause, avec détection des conflits et sauvegarde locale.
- Ajout de boutons tactiles pour direction, frein, accélération, caméra et pause.

### Limites
- Le profil reste local à un appareil et ne constitue pas un compte en ligne.
- Le catalogue et les missions représentent une première base de progression, pas le système complet prévu par le cahier des charges.

## 0.3.0 — 18 décembre 2026

### Conduite et stabilité
- Remplacement de la mise à jour variable de la conduite par une simulation physique à pas fixe de 120 Hz.
- Courbe d'accélération progressive avec résistance au roulement et traînée aérodynamique simplifiées.
- Direction progressive qui s'adoucit avec l'augmentation de la vitesse.
- Prise en compte de profils d'adhérence distincts pour chaussée, trottoir et terrain hors chaussée.
- Modèle de glissement latéral léger et amorti selon la surface.
- Inclinaison du châssis en virage calculée à partir de l'accélération latérale simulée.
- Transfert de charge au freinage et à l'accélération avec animation indépendante des suspensions avant et arrière.
- Inclinaison longitudinale du châssis lors des phases d'accélération et de freinage.
- Feu arrière plus lumineux pendant le freinage.
- Réinitialisation des états physiques lors du lancement d'une nouvelle balade.

### Commandes et affichage
- Mise en pause automatique lorsque l'onglet perd le focus ou devient masqué, afin d'éviter les commandes bloquées.
- Résolution de rendu plafonnée de façon plus prudente sur les appareils tactiles.
- Qualité graphique appliquée aussi après un redimensionnement de fenêtre.

### Intégration continue
- Ajout d'une vérification syntaxique du module JavaScript dans GitHub Actions.
- Le workflow demande désormais l'activation/provisioning de GitHub Pages lorsqu'aucun site Pages n'est encore créé.

### À vérifier manuellement
- Ressenti de la conduite au clavier, à la manette et au tactile.
- Réaction visuelle des suspensions et du pilote dans le navigateur.
- Collision contre chaque type d'obstacle et aux limites du quartier.
- Publication effective GitHub Pages et chargement du site public.

Cette version ne prétend pas encore fournir une simulation complète, un monde ouvert étendu, un catalogue achetable, une économie persistante ou un multijoueur.

## 0.2.0 — Prototype initial

- Première scène Three.js et premier quartier urbain compact.
- Trottinette 3D et pilote stylisé construits avec des primitives.
- Menu, garage, paramètres, HUD, pause et mini-carte.
- Commandes clavier, tactiles et prise en charge initiale des manettes.
- Deux vues de caméra, personnalisation de couleur et son synthétique de moteur.
- Cycle jour/nuit, bâtiments, routes, arbres, mobilier, voitures décoratives et piétons animés.
