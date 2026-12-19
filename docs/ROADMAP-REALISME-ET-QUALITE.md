# E-Scooter World — feuille de route réaliste et qualité de production

## Priorité immédiate : cohérence et sensations
- Conserver une base de conduite stable et mesurable, isolée du rendu.
- Direction progressive et angle réduit à vitesse élevée, réponse au grip, dérive maîtrisée, inclinaison et transfert de charge.
- Réviser chaque réglage par essais réels en navigateur et mesures; ne pas prétendre qu'un réglage est parfait sans essai clavier/tactile/gamepad.
- Animation du pilote par poses articulées et transitions amorties : conduite normale, accélération, freinage, virage, wheelie, saut ludique, atterrissage et arrêt.
- Réduire les poses génériques : le regard, le torse, les épaules, les coudes et les genoux doivent contribuer au mouvement, sans traverser le véhicule.
- Suspensions avant/arrière, compression, détente, limites de course, amortissement et cohérence visuelle avec le contact roue-sol.
- Roues, pneus, jantes, disques, étriers, câbles, feux et cockpit détaillés; chaque pièce doit rester attachée correctement lors de la direction, de l'inclinaison et des animations.
- Réactions d'impact proportionnelles à la vitesse de jeu et amorties; pas de téléportation ni de secousse incontrôlée.

## Ville ouverte et activités
- Quartiers reliés sans coupure visuelle : centre, est, ouest et front de mer.
- Routes lisibles avec voies, intersections, trottoirs, bordures, passages piétons, éclairage, panneaux, mobilier urbain et points d'intérêt.
- Circulation de PNJ et véhicules uniquement quand leur IA, leurs trajectoires, leurs collisions et leur performance sont testées.
- Missions variées : exploration, checkpoints, balade côtière, collecte, livraison fictive, défi chronométré et objectifs de progression.
- GPS, minimap, marqueurs et HUD restent clairs en cockpit, en vue externe et sur écran mobile.
- Atelier : moteur, batterie, pneus, freins et réglages avec effets compréhensibles, sauvegarde et retour aux valeurs de base.
- Système de batterie/recharge cohérent et indicateurs accessibles.

## Qualité graphique
- Matériaux PBR cohérents : caoutchouc, métal, plastique, verre, peinture et asphalte.
- LOD, ombres, éclairage, brouillard et distance d'affichage adaptatifs.
- Palette et contraste lisibles; éviter les détails décoratifs qui masquent la route ou la navigation.
- Réduire les répétitions visibles de bâtiments, arbres, fenêtres et props; variation contrôlée par quartiers.
- Aucune géométrie inversée, trou visible, objet flottant ou pièce traversant une autre sans raison artistique.
- Tests de scène : intersections de routes, trottoirs, bornes de recharge, portes, rampes, plage, ponton et zones de collision.

## Son et immersion
- Audio procédural ou original : moteur, roulement, frein, cliquetis de suspension, environnement, vent et interface.
- Intensité liée à la vitesse, à l'accélération, au freinage et à la surface; fond sonore réglable.
- Caméra cockpit avec LCD et commandes; caméra extérieure amortie; transition de vue sans coup brusque.
- Cycle jour/nuit, éclairage urbain et météo légère; effets visuels sans pénaliser la visibilité ou la performance.

## Contrôle et accessibilité
- PC : touches configurables, souris pour regarder, bouton clair pour libérer/verrouiller le pointeur, pause et remappage.
- Mobile/tablette : boutons contextuels, tailles adaptables, zones tactiles confortables, look joystick et bouton pour masquer les commandes de regard.
- Gamepad : dead zones, vibration réglable et commandes équivalentes.
- Tous les modes doivent être testés séparément; le clavier ne doit pas servir de référence unique.

## Robustesse et tests
- Tests unitaires de dynamique, progression, récompenses, sauvegarde, missions et contrôles.
- Tests d'intégration pour démarrage, garage, sélection véhicule, lancement de balade, arrêt, recharge, changement de mode, collecte, course et retour menu.
- Scénarios de régression pour anciennes sauvegardes, batterie faible, collisions, limite de ville, changement de caméra et contrôle remappé.
- Vérification console, erreurs JS, chargement des assets, fps, mémoire et tailles d'écran.
- Validation visuelle manuelle sur navigateur recommandée avant toute publication.
- Le CI réussi confirme uniquement les contrôles automatisés qui y sont exécutés, pas la qualité visuelle ni le ressenti de conduite.

## Ordre de travail
1. Base dynamique et tests (0.6.0 en cours).
2. Posture procédurale du pilote et poses de conduite.
3. Suspensions et contact visuel roue-sol plus cohérents.
4. Caméra, cockpit, audio et feedback affinés.
5. Tests multi-commandes et qualité de scène.
6. Densification de la ville, PNJ, circulation et activités seulement après stabilité du socle.
7. Optimisation, audit visuel, test de navigateur et publication contrôlée.

## Référence de conception
ProRiders sert d'inspiration générale pour la fluidité, la richesse de la conduite et la sensation de liberté, sans réutiliser ses scripts, modèles, sons, carte, logos ou interface exacte. E-Scooter World garde son propre contenu et son identité.
