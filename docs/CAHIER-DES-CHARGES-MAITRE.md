# E-SCOOTER WORLD — Cahier des charges maître

**Document directeur du projet · Version 1.0 · 18 décembre 2026**

> Ce document constitue la référence de conception et de développement d'E-Scooter World. Il décrit la cible à construire, l'ordre de réalisation et les critères qui permettront de vérifier le résultat. Il ne prétend pas que les fonctionnalités décrites sont déjà présentes.

## 0. Instruction obligatoire à tout assistant qui travaille sur le projet

Avant toute modification, lire intégralement ce document, le README, puis inspecter les fichiers et l'historique GitHub réellement présents. Ne jamais supposer qu'un ancien résumé décrit encore exactement le dépôt.

**Règle de conservation du travail existant :**
- Ne supprimer, écraser ou réécrire en bloc aucune fonctionnalité simplement parce qu'une nouvelle architecture semble plus pratique.
- Commencer par établir un inventaire des fonctionnalités existantes et de leurs dépendances.
- Conserver toute fonction qui marche. L'améliorer progressivement ou la remplacer par une version supérieure qui assure au minimum les mêmes usages.
- Garder le menu, le garage, les paramètres, les commandes clavier/tactiles/manette, la coloration de la trottinette, les vues caméra, le HUD, la mini-carte, le cycle jour/nuit, l'audio, les piétons, les bâtiments et les routes déjà construits, sauf preuve technique qu'un élément doit être remplacé.
- Avant un remplacement, écrire ce qui sera conservé, ce qui change et comment les anciennes possibilités seront retrouvées.
- Travailler par petites étapes vérifiables. Faire un commit compréhensible après chaque étape cohérente.
- Ne jamais déclarer une fonctionnalité terminée sans test réel et résultat observé.
- Ne jamais publier une version qui ne démarre plus. En cas de régression, corriger ou revenir au dernier commit stable.
- Ne jamais oublier ou retirer un détail visuel, une fonction, une commande, un script, un asset ou un système que nous avons décidé de garder. Avant chaque modification, établir une courte liste de conservation puis la comparer au résultat.
- Toute suppression ou réécriture doit être justifiée par un besoin technique, annoncée avant intégration et accompagnée d'un remplacement au moins équivalent.
- Ne jamais faire de force-push, supprimer l'historique ou écraser la branche principale pour gagner du temps.
- Ne jamais inventer un résultat de test, une capture, un déploiement ou une fonctionnalité.

**Travail directement dans GitHub :** le dépôt github.com/raphaelkatan466-creator/E-Scooter-World, branche principale main, est la source de vérité. Les futures modifications de code, documents, assets, tests et configurations doivent être enregistrées dans ce dépôt avec des commits explicites. Ne pas créer un projet parallèle ou demander à l'utilisateur de recopier manuellement les changements sans nécessité. Si une permission ou une action requise n'est pas disponible, l'expliquer clairement et proposer le plus petit geste manuel nécessaire.

## 1. Vision et promesse du jeu

Créer un jeu indépendant de simulation et d'exploration 3D de trottinettes électriques, accessible depuis un navigateur sur ordinateur, téléphone et tablette. Le niveau d'ambition est celui d'un jeu de conduite abouti : une conduite crédible et gratifiante, une ville cohérente et vivante, des véhicules soignés, une progression utile, un garage fonctionnel et un univers assez vaste pour donner envie d'explorer.

L'objectif est de réunir les idées générales les plus intéressantes de **Drive A Kukirin** et **Scooter Horizon**, puis de les approfondir avec une meilleure cohérence, une ergonomie plus soignée, une physique plus stable, une optimisation multiplateforme et un contenu original. Il ne faut copier aucun modèle 3D, texture, carte, interface, son, code, nom commercial ou autre création protégée de ces jeux.

Le réalisme doit servir le plaisir et la lisibilité. Le jeu doit être visuellement détaillé sans devenir confus, physiquement crédible sans être pénible à contrôler, et riche sans remplir la carte d'éléments répétitifs.

### Principes non négociables

1. **Qualité avant quantité.** Une zone compacte, crédible et terminée vaut mieux qu'un vaste décor vide.
2. **Fonctions réelles.** Chaque bouton, menu, achat, réglage, mission et amélioration doit faire quelque chose de vérifiable.
3. **Cohérence spatiale.** Aucun bâtiment flottant, toit inversé, trou inexpliqué, route qui se termine dans un mur, collision invisible ou objet sans raison apparente.
4. **Identité originale.** Créer des modèles, lieux, sons et interfaces propres au projet.
5. **Multiplateforme dès le début.** Le clavier, la souris, la manette et le tactile doivent être pris en compte dans chaque système.
6. **Performance mesurée.** Les beaux graphismes ne doivent pas rendre le jeu inutilisable sur les appareils modestes.
7. **Stabilité.** Chaque livraison conserve une version jouable.
8. **Transparence.** Les éléments prévus, en cours, testés et terminés sont distingués.
9. **Design remarquable.** L'ensemble doit être élégant, très soigné et immédiatement reconnaissable ; aucune interface ou zone du monde ne doit donner une impression générique, bâclée ou laissée à l'état de brouillon.

## 2. Références et idées retenues

Les pages publiques des jeux de référence présentent notamment les idées suivantes :

- **Drive A Kukirin** : trottinettes et vélos électriques, conduite, monde ouvert, véhicules à la première personne, compteurs, équipements, personnalisation et améliorations, maisons et garages, emplois, quêtes, récompenses et événements. Source : [page Roblox Drive A Kukirin](https://www.roblox.com/games/71704434889758/Drive-A-Kukirin).
- **Scooter Horizon** : physique avec suspension, transfert de poids, comportement à vitesse élevée, monde ouvert et modèles de scooters détaillés. Source : [page Roblox Scooter Horizon](https://www.roblox.com/games/73823863661992/Scooter-Horizon).
- **ProRiders [BETA] — référence signalée par le joueur, créateur @briz_developer** : inspiration complémentaire pour la sensation générale d'une simulation de trottinette, la lisibilité des commandes et l'organisation des réglages. Développer une expérience originale ; ne jamais reprendre ses scripts, modèles, carte, sons ou interface.

Ces pages sont des descriptions de leurs créateurs, pas un audit complet de toutes les fonctions en jeu. Les caractéristiques exactes et les mises à jour devront être revérifiées si une comparaison détaillée est nécessaire.

### Traduction dans notre jeu

| Domaine | Base d'inspiration | Notre exigence |
| --- | --- | --- |
| Flotte de véhicules | Plusieurs scooters et vélos | Catalogue cohérent, modèles originaux, caractéristiques et sensations distinctes |
| Conduite | Réponse fluide et comportement crédible | Modèle dynamique stable, mesuré, réglable et agréable |
| Suspension | Débattement et transfert de poids | Suspension visuellement animée et reliée au comportement du châssis |
| Vue pilote | Première personne et compteur | Vue immersive lisible, cockpit et tableau de bord fonctionnels |
| Personnalisation | Peinture, accessoires, améliorations | Pièces visibles, réglages clairs, sauvegarde du montage |
| Garage | Sélection et exposition des véhicules | Atelier 3D interactif, achat, entretien et comparaison |
| Monde ouvert | Exploration | Quartiers reliés, routes cohérentes et lieux avec une utilité |
| Activités | Emplois, quêtes, événements | Missions variées, itinéraires et récompenses équilibrées |
| Habitations | Maisons et garages | Propriété, décoration et espace pour exposer les véhicules |
| Social | Balades entre joueurs | Multijoueur ultérieur, sûr, stable et respectueux |

Le jeu ne doit pas intégrer ni valoriser des manœuvres ou défis de conduite risqués. Les activités compétitives doivent se dérouler dans des espaces de jeu dédiés, avec des règles claires, sans encourager les comportements dangereux sur la voie publique. Le cœur du jeu reste l'exploration et la conduite maîtrisée.

## 3. État de départ vérifié — base à préserver

À l'inspection du dépôt le 18 décembre 2026, la branche main contient notamment :
- index.html : structure de l'interface et canvas 3D.
- styles.css : présentation du menu, du HUD, des panneaux et des commandes.
- src/main.js : scène Three.js, génération de l'environnement, scooter et pilote, audio, commandes et boucle de rendu.
- src/gameplay/progression.mjs : profil solo local, catalogue, missions, achats, niveaux et normalisation des touches.
- tests/progression.test.mjs et tests/interface.test.mjs : tests unitaires de progression et contrôles structurels de l'interface.
- start.bat : lancement local sur Windows.
- README.md : présentation et procédure de lancement.
- .github/workflows/deploy-pages.yml : workflow de publication Pages.
- .nojekyll et dossier payload/ : éléments techniques de la publication et/ou de l'archive source à auditer avant tout nettoyage.

### Fonctionnalités déjà repérées dans le code

**Interface et modes :**
- écran de démarrage, menu principal, garage avec catalogue, missions, paramètres, HUD et pause ;
- démarrage, reprise, pause et retour au menu ;
- réglage de qualité graphique, son et vibration, enregistré dans le profil local ;
- remappage clavier des commandes principales (accélération, frein, direction, caméra et pause), avec refus des conflits ;
- WASD et flèches directionnelles comme commandes initiales/alternatives ;
- boutons tactiles pour gauche, droite, frein, accélération, caméra et pause ;
- prise en charge initiale de manettes via l'API Gamepad.

**Monde :**
- réseau de rues, routes, marquages, trottoirs et passages piétons ;
- bâtiments, façades, fenêtres, toitures et enseignes procédurales ;
- arbres, lampadaires, bancs, poubelles, panneaux, jardinières, bornes et stationnements vélos ;
- quelques voitures décoratives et piétons animés ;
- reliefs, silhouettes de bâtiments lointains et nuages ;
- cycle jour/nuit et éclairage de rue.

**Véhicule et conduite :**
- scooter modélisé en pièces Three.js : pneus, jantes, disques, deck, fourche, guidon, écran, phare, réflecteurs, câbles et détails de suspension ;
- pilote stylisé avec casque et posture de conduite ;
- changement de couleur enregistré dans le profil ;
- accélération, freinage, marche arrière, direction, inclinaison simplifiée, rotation des roues et collisions simplifiées ;
- paramètres de conduite différents pour les modèles du catalogue ;
- vue immersive à la première personne, permanente et cadrée sur le poste de conduite ;
- affichage de vitesse, batterie de jeu, horloge et mini-carte ;
- son moteur synthétique simple.

**Progression déjà présente et limites à prendre en compte :**
- un profil solo local avec crédits, XP, niveaux, modèles possédés, couleurs, paramètres et touches configurées ;
- un catalogue initial de quatre modèles, avec achat et sélection selon les crédits/niveaux ;
- des missions de découverte et de distance, avec récompenses et possibilité d'annulation ;
- la progression et les réglages sont conservés dans localStorage, sans synchronisation entre appareils ;
- le monde reste une petite zone de démonstration, pas encore une grande carte ;
- les véhicules de circulation et piétons présents sont principalement décoratifs ;
- les collisions sont simplifiées et ne forment pas une véritable simulation physique ;
- le personnage et le scooter sont construits avec des primitives et demandent un vrai travail de modélisation ;
- le garage ne propose pas encore toutes les pièces, améliorations et options prévues ;
- les sauvegardes serveur, comptes, synchronisation en ligne et multijoueur ne sont pas encore développés ;
- les données localStorage ne sont pas des sauvegardes sécurisées multi-appareils.

**Important :** cette liste est un inventaire de ce qui a été repéré dans le code, pas une certification que chaque fonction est sans bug. Avant chaque évolution, reproduire et tester le comportement existant.

## 4. Expérience de jeu complète

### 4.1 Démarrage et onboarding
- Écran de chargement propre avec progression réelle du chargement des ressources.
- Menu d'accueil avec nom du jeu, visuel original, boutons Jouer, Garage, Catalogue, Paramètres et À propos.
- Reprise de la dernière session locale si les données sont valides.
- Petit tutoriel facultatif : se déplacer, freiner, tourner, changer de caméra, ouvrir la carte et retourner au garage.
- Aucun compte obligatoire pour essayer le prototype.
- Explication claire des commandes selon l'appareil détecté.

### 4.2 Boucle de jeu
1. Choisir ou récupérer une trottinette.
2. Sortir du garage et explorer.
3. Découvrir des lieux et accepter une activité.
4. Suivre un itinéraire clair et accomplir l'objectif.
5. Recevoir une récompense cohérente.
6. Dépenser ses crédits dans le garage, l'entretien, les accessoires ou de nouveaux véhicules.
7. Débloquer progressivement de nouvelles zones et activités.

Cette boucle doit être compréhensible, équilibrée et non répétitive.

## 5. Conduite et physique — priorité maximale

La conduite est le cœur du jeu. Elle doit être travaillée avant d'agrandir fortement la carte.

### 5.1 Modèle de déplacement
- Utiliser un pas de simulation fixe ou semi-fixe, indépendant du taux de rafraîchissement, avec interpolation visuelle.
- Mesurer vitesse, accélération, inertie, freinage, rayon de braquage, adhérence et stabilité.
- Distinguer vitesse longitudinale et latérale, direction du guidon, orientation du châssis et glissement.
- Prendre en compte masse totale, centre de gravité, empattement, diamètre des roues et répartition de masse.
- Différencier moteur avant, arrière ou double moteur si ces caractéristiques sont définies pour un modèle.
- Différencier freinage avant/arrière, puissance disponible et comportement des pneus.
- Limiter les valeurs absurdes et stabiliser les transitions entre marche avant, arrêt et marche arrière.
- Ne pas permettre au véhicule de traverser murs, bâtiments, trottoirs solides ou véhicules.
- Prévoir une réinitialisation de position si le véhicule reste bloqué, sans perdre la progression.

### 5.2 Suspensions et contact au sol
- Créer une suspension avant et arrière indépendante lorsque le véhicule le permet.
- Utiliser débattement, ressort, amortissement et limites mécaniques cohérents.
- Faire réagir le châssis aux bosses, raccords de chaussée, pavés et bordures franchissables.
- Garder les roues visuellement au contact du sol.
- Limiter les oscillations artificielles et éviter les vibrations permanentes.
- Relier l'animation de suspension à la simulation, pas à une simple oscillation décorative.
- Prévoir des profils de surface : asphalte lisse, asphalte rugueux, pavés, béton et chemin stabilisé.
- Les surfaces doivent modifier la sensation de roulement et le bruit, sans rendre les commandes imprévisibles.

### 5.3 Posture et animations du pilote
- Modèle humanoïde proportionné, vêtements et casque détaillés.
- Mains correctement alignées sur les poignées, pieds posés sur le deck.
- Articulations des épaules, coudes, hanches, genoux, chevilles et cou.
- Inclinaison légère et naturelle en virage, freinage et accélération.
- Réactions du corps aux irrégularités, sans mouvements exagérés.
- Pieds et mains doivent rester attachés au véhicule sans glissement visible.
- Transitions fluides entre immobilité, roulage, arrêt et descente du véhicule.
- Animations adaptées à la vitesse et à la direction, sans saccades.

### 5.4 Freinage, adhérence et sécurité de simulation
- Freinage progressif, dosable, prévisible et différencié selon le véhicule.
- Distance d'arrêt cohérente avec vitesse, masse et surface.
- Réaction contrôlée à une chaussée humide, sans perte d'adhérence soudaine injustifiée.
- Aides de conduite facultatives : assistance au freinage, stabilité et sensibilité de direction.
- Le jeu doit favoriser le port du casque, le respect des feux, des passages piétons et des limitations simulées.
- Ne pas créer de tutoriel ni de récompense incitant à reproduire des manœuvres dangereuses dans la vie réelle. Les défis chronométrés se déroulent sur des circuits fictifs fermés, avec des objectifs de trajectoire et de régularité.

### 5.5 Tests obligatoires de conduite
- Accélérer depuis l'arrêt et relâcher les commandes.
- Freiner à plusieurs vitesses.
- Effectuer un virage progressif dans les deux sens.
- Changer rapidement de direction et vérifier l'absence de basculement artificiel.
- Rouler sur chaque type de surface.
- Franchir les irrégularités prévues.
- Tester les collisions avec murs, voitures, mobilier, bordures et limites de zone.
- Tester une fenêtre qui perd le focus, un onglet masqué et une manette déconnectée.
- Refaire tous les essais au clavier, à la manette et au tactile.

## 6. Trottinettes, catalogue et garage

### 6.1 Flotte
Créer progressivement une gamme de véhicules originaux et reconnaissables : modèle urbain compact, modèle polyvalent, modèle confortable, modèle longue autonomie et modèle tout-chemin destiné aux sentiers autorisés du monde fictif.

Chaque véhicule doit avoir une fiche de caractéristiques cohérente :
- masse et dimensions ;
- puissance de jeu et courbe d'accélération ;
- vitesse maximale simulée adaptée à l'équilibrage ;
- autonomie et consommation de jeu ;
- diamètre et type de pneus ;
- suspension et débattement ;
- freins ;
- motricité ;
- maniabilité ;
- confort ;
- prix et niveau de déblocage.

Ne pas publier de fausses spécifications de marques réelles. Les valeurs sont des paramètres de jeu et doivent être identifiées comme tels. Éviter les logos et reproductions commerciales non autorisés : concevoir des marques fictives et des silhouettes originales.

### 6.2 Modèles 3D
Chaque scooter doit être construit à l'échelle, avec proportions cohérentes, matériaux distincts et détails visibles de près :
- cadre, deck, grip, garde-boue, potence et guidon ;
- pneus, sculptures, jantes, moyeux et axes ;
- freins, étriers et disques ;
- fourche et éléments de suspension ;
- écran, boutons et câbles ;
- phare avant, feu arrière, clignotants et réflecteurs ;
- soudures, vis, raccords, caoutchouc, métal, plastique et verre ;
- petites imperfections visuelles contrôlées pour éviter l'aspect jouet.

Prévoir des niveaux de détail (LOD) ou versions simplifiées pour les véhicules éloignés.

### 6.3 Garage interactif
- Présentation 3D avec rotation de caméra, zoom et éclairage adapté.
- Sélection des véhicules possédés et aperçu des véhicules à débloquer.
- Comparaison des caractéristiques.
- Acheter avec crédits de jeu, confirmer le coût et vérifier le solde.
- Choisir le véhicule actif et le faire apparaître à un point autorisé.
- Peinture par zones, finitions et palettes.
- Accessoires cosmétiques compatibles avec la géométrie.
- Pièces améliorables ayant un effet clair sur les statistiques.
- Sauvegarde des configurations et possibilité de restaurer un montage.
- Aucun bouton d'achat ne doit être purement décoratif.

### 6.4 Entretien et état
Ajouter progressivement un entretien ludique et non punitif : état visuel, usure fictive des pneus, batterie de jeu, nettoyage et réparations. Les impacts doivent être clairement expliqués et toujours réparables avec une action simple.

## 7. Monde ouvert et direction artistique

### 7.0 Direction artistique globale et design de l'interface

- Définir une identité visuelle immédiatement reconnaissable : moderne, premium, sportive et urbaine, sans surcharge.
- Le résultat doit être visuellement séduisant dès le premier écran : composition équilibrée, finitions nettes, détails graphiques intentionnels et aucun aspect de maquette générique ou de panneau administratif.
- Conserver la palette sombre bleu-ardoise et l'accent citron lumineux du prototype comme base ; ajouter des couleurs secondaires uniquement lorsqu'elles ont une fonction lisible.
- Utiliser une échelle typographique cohérente, des titres expressifs, des libellés lisibles et une hiérarchie claire.
- Harmoniser les espacements, les rayons, les bordures, les ombres, les panneaux vitrés et les états de boutons dans tout le jeu.
- Soigner chaque écran : démarrage, menu, garage, catalogue, missions, paramètres, pause et HUD ; aucune page ne doit sembler provisoire par rapport aux autres.
- Soigner les détails qui font la qualité perçue : icônes homogènes, boutons bien proportionnés, cartes structurées, retours d'interaction précis, états vides et chargements élégants, textures et reflets maîtrisés.
- Donner aux menus, au garage, aux cartes de catalogue et de missions, ainsi qu'au HUD, une finition comparable ; éviter les mélanges de styles, les alignements approximatifs et les textes trop petits.
- Prévoir des micro-animations élégantes et rapides, uniquement lorsqu'elles donnent un retour utile ; respecter la préférence de réduction des animations.
- Faire ressortir les informations importantes (vitesse, batterie, mission, argent, niveau) sans encombrer la vue de conduite.
- Prévoir des états visuels explicites : normal, survol, appuyé, sélectionné, désactivé, chargement, erreur et confirmation.
- Garantir une lisibilité élevée sur fonds clairs comme sombres, avec contraste, focus clavier visible et tailles adaptées au tactile.
- La 3D et l'interface doivent partager la même direction artistique : éclairage, matériaux, enseignes, couleurs, icônes et ambiance doivent sembler appartenir au même jeu.
- Chaque nouvelle fonction doit être dessinée dans le système visuel existant dès sa conception, pas simplement ajoutée avec un style par défaut.
- Comparer régulièrement des captures du même écran et du même cadrage ; toute amélioration doit être cohérente avec l'identité déjà validée.
- Ne pas sacrifier la fluidité, la lisibilité ou la simplicité des commandes pour ajouter des effets décoratifs.

### 7.1 Première zone de production
Terminer une zone pilote de grande qualité avant toute extension massive. Elle doit inclure :
- une avenue principale et plusieurs rues secondaires ;
- des intersections lisibles, ronds-points ou carrefours si le plan le justifie ;
- trottoirs, bordures, pistes cyclables clairement signalées, passages piétons et arrêts ;
- maisons, immeubles, commerces, garage et petits espaces publics ;
- parkings, placettes, bancs, arbres et signalétique ;
- un réseau routier continu, sans impasse incohérente ;
- des limites de zone naturelles et discrètes.

### 7.2 Régions futures
Construire progressivement, chacune avec identité, palette, architecture, végétation, sons et activités :
1. quartier résidentiel de départ ;
2. centre-ville commerçant ;
3. zone de promenade et front de mer ;
4. campagne et petits villages ;
5. routes de collines et montagne ;
6. zone industrielle et entrepôts ;
7. parc et voies vertes ;
8. zone d'essai/circuit fermé pour activités chronométrées.

Ne pas charger toutes les régions au même moment. Utiliser streaming de zones ou chargement à la demande quand l'architecture le permet.

### 7.3 Architecture et cohérence
- Définir une grille de construction, des hauteurs d'étage, largeurs de portes, trottoirs et routes cohérentes.
- Chaque bâtiment doit posséder fondations, murs, toiture correctement orientée, portes et fenêtres à l'échelle, escaliers si nécessaires et collisions adaptées.
- Vérifier le sens des faces, normales, UV, matériaux et points de pivot.
- Éviter les surfaces qui se chevauchent, les objets flottants et les ouvertures accidentelles.
- Les façades doivent varier sans répétition évidente : matériaux, balcons, volets, encadrements, enseignes, climatiseurs, gouttières, boîtes aux lettres et éclairage.
- Les intérieurs ne sont requis que pour les bâtiments accessibles ; les autres peuvent avoir des façades et fenêtres convaincantes.
- Prévoir une signalétique cohérente et lisible.

### 7.4 Sols, routes et végétation
- Matériaux distincts pour asphalte, béton, pavés, terre, herbe et bordures.
- Marquages routiers alignés sur les voies et intersections.
- Textures avec variations d'échelle, roughness et normal maps si disponibles.
- Éviter le carrelage répétitif ou les textures étirées.
- Végétation variée par espèces, taille et densité, avec collisions raisonnables.
- Adapter la densité de décor à la distance et aux performances.

### 7.5 Ambiance et météo
- Cycle jour/nuit progressif avec transition du ciel, lumière ambiante, direction du soleil, éclairage des fenêtres et lampadaires.
- Météo par états : clair, couvert, pluie légère, pluie plus soutenue et brouillard doux.
- Sol mouillé avec reflets maîtrisés, pas de miroir irréaliste.
- Nuages, vent léger sur les arbres et ambiance sonore évolutive.
- Les changements météo doivent être progressifs, lisibles et optionnels côté performance.

## 8. Monde vivant : trafic, piétons et interactions

### 8.1 Circulation
- Véhicules non-joueurs sur des voies définies.
- Suivi de voie, distances de sécurité, freinage, feux et priorités simulées.
- Vitesse raisonnable selon la zone.
- Variété de véhicules et de couleurs.
- Réaction cohérente aux obstacles et au joueur.
- Ne jamais faire apparaître une voiture dans le joueur ou à travers un bâtiment.
- Densité réglable selon la puissance de l'appareil.

### 8.2 Piétons
- Chemins piétons, points d'attente et traversées prévues.
- Animations de marche, arrêt, regard et interaction simples.
- Éviter les PNJ qui traversent au hasard la circulation.
- Collisions discrètes et comportement prévisible.
- LOD et réduction d'activité hors champ.

### 8.3 Interactions du décor
- Portes de garage, panneaux, bornes, distributeurs ou objets d'ambiance peuvent être interactifs si cela sert le jeu.
- Les commerces ont un nom, une fonction et des horaires simulés.
- Les lieux importants sont trouvables depuis la carte.
- Pas de décor interactif qui ne fait rien après avoir attiré l'attention du joueur.

## 9. Activités, missions et progression

### 9.1 Activités
Créer des missions variées et sûres : livraisons avec itinéraires, découverte de lieux, parcours de précision à vitesse maîtrisée, visites guidées, défis de régularité sur circuit fermé, collecte d'objets dans les zones autorisées et événements communautaires.

Chaque activité doit comporter :
- un objectif clair ;
- un point de départ et une destination ;
- un itinéraire facultatif ou suggéré ;
- une durée indicative ;
- des conditions de réussite ;
- une récompense connue avant le départ ;
- une possibilité d'annulation et de reprise si adaptée.

### 9.2 Économie
- Une seule monnaie de jeu au départ.
- Prix affichés avant confirmation.
- Récompenses proportionnelles à la difficulté et à la durée.
- Aucun achat réel obligatoire pour progresser.
- Pas de mécanique de hasard payante ni de système de pari.
- Historique simple des gains et dépenses.
- Prévenir les duplications de récompenses et les achats multiples involontaires.

### 9.3 Progression
- Niveaux ou réputation débloquant régions et activités.
- Récompenses cosmétiques et véhicules accessibles par le jeu.
- Progression équilibrée pour ne pas rendre les premières heures répétitives.
- Sauvegarde de la progression.
- Objectifs quotidiens facultatifs seulement s'ils ne deviennent pas une obligation de connexion.

## 10. Habitations et personnalisation du monde

- Maisons et garages achetables avec monnaie de jeu lorsque l'économie sera prête.
- Espaces de rangement pour les véhicules.
- Décoration simple : peinture, éclairage, affiches, mobilier et rangements.
- Point de réapparition choisi parmi les lieux autorisés.
- Inventaire de décorations avec aperçu et confirmation.
- Les propriétés doivent avoir une utilité réelle, pas seulement être des icônes sur la carte.

## 11. Carte, navigation et interface

### Interface générale
- Design professionnel, lisible, cohérent et non encombrant.
- Menus adaptés aux formats paysage et portrait.
- Icônes compréhensibles, hiérarchie visuelle claire, tailles de boutons tactiles suffisantes.
- Contrastes corrects et polices lisibles.
- Traduction française complète au départ, structure prête pour d'autres langues.
- Notifications brèves et non intrusives.

### HUD de conduite
- Vitesse, état de la batterie de jeu, statut du véhicule, mini-carte et objectif courant.
- Indicateurs lisibles sans cacher la route.
- Affichage personnalisable et simplifié sur mobile.
- Compteur et unité clairement indiqués.
- Possibilité de masquer les éléments secondaires.

### Carte
- Carte du monde avec rues et zones connues.
- Position du joueur, garage, commerces, missions et points d'intérêt.
- Marqueur de destination et itinéraire.
- Légende et zoom.
- Éviter la mini-carte décorative fausse : les routes affichées doivent correspondre à la géométrie du monde.

### Caméras
- Vue à la première personne, verrouillée et stable, depuis la position de pilotage, avec guidon et tableau de bord visibles.
- Le joueur peut regarder autour de lui en faisant glisser la souris sur la scène 3D (PC) ou le doigt sur la scène (téléphone/tablette), sans changer de vue.
- Un bouton « REGARD : ON / SOURIS LIBRE » désactive ou réactive le regard libre. Le curseur n'est jamais capturé : les quêtes, menus et autres boutons restent accessibles.
- La caméra suit sobrement les mouvements du châssis et de la suspension ; aucune bascule vers une caméra extérieure pendant la conduite.
- Option de sensibilité, inversion et distance de caméra.
- Transitions progressives et absence de passage à travers les murs.

## 12. Audio et immersion

- Sons de moteur ou moteur électrique adaptés au véhicule et à la vitesse.
- Bruit de roulement selon la surface.
- Freinage, clignotants, sonnette ou avertisseur discret, interactions de garage.
- Ambiances différentes selon les régions et les moments de la journée.
- Pluie, vent, circulation et oiseaux selon le contexte.
- Musique de menu facultative avec volume indépendant.
- Réglage général, musique, effets et ambiance.
- Utiliser uniquement des sons originaux ou dont la licence autorise explicitement le projet.
- Ne pas déclencher l'audio avant une interaction utilisateur si les restrictions du navigateur l'empêchent.

## 13. Graphismes et rendu 3D

- Direction artistique réaliste mais légèrement stylisée si cela aide la lisibilité et la performance.
- Éclairage physiquement cohérent, ombres de qualité et tone mapping maîtrisé.
- Matériaux PBR lorsque pertinents : albedo, roughness, metalness, normal maps.
- Reflets réservés aux surfaces qui en ont besoin, avec solution de repli mobile.
- Anti-aliasing adapté à l'appareil.
- Occlusion et effets de post-traitement uniquement s'ils apportent un gain visible sans coûter trop cher.
- Brume et distance d'affichage réglées pour masquer naturellement les limites du monde.
- Variations de textures et petits détails pour éviter l'aspect de primitives simples.
- Les graphismes doivent rester cohérents à toutes les distances ; LOD, imposteurs et instancing pour les décors répétitifs.

Ne pas activer systématiquement tous les effets les plus coûteux. Chaque effet doit être mesuré et pouvoir être réduit ou désactivé sur les appareils mobiles.

## 14. Ordinateur, mobile et tablette

### Ordinateur
- Clavier/souris, raccourcis configurables et manette.
- Le remappage doit rester simple, sauvegarder les choix, refuser les conflits et proposer une réinitialisation.
- Conserver WASD et les flèches comme configuration initiale ; la caméra et la pause doivent rester configurables.
- Plein écran et redimensionnement correct.
- Réglages graphiques et sensibilité.

### Mobile et tablette
- Commandes tactiles configurables, grandes zones tactiles et placement ergonomique.
- Disposer de boutons clairement identifiés pour gauche, droite, frein, accélération, caméra et pause.
- Adapter la taille et l'espacement des groupes de boutons aux petits téléphones, aux tablettes et au paysage ; ne jamais masquer la conduite ou le HUD essentiel.
- Prise en compte des encoches, barres système et zones sûres.
- Orientation recommandée expliquée sans bloquer abusivement l'appareil.
- HUD compact en portrait et paysage.
- Limitation automatique de la résolution, des ombres, de la densité et des effets.
- Support des appareils tactiles modestes.
- Pas de dépendance à un hover souris.
- Tests tactiles sur de vrais formats d'écran ou émulateurs.

### Accessibilité
- Taille des textes ajustable si possible.
- Contraste et daltonisme pris en compte pour les informations essentielles.
- Réduction des effets de caméra et du mouvement si nécessaire.
- Volume séparé et possibilité de couper les sons.
- Commandes alternatives et remappage progressif.

## 15. Architecture technique et qualité du code

La base actuelle est un projet web Three.js. Conserver cette technologie tant qu'elle permet d'atteindre les objectifs. Ne pas migrer de moteur sans prototype comparatif, justification écrite et plan de migration qui préserve toutes les fonctions.

### Architecture cible proposée

Séparer progressivement le code en modules :
- core/ : démarrage, configuration, boucle, gestion des scènes et erreurs ;
- rendering/ : renderer, éclairage, qualité, matériaux et post-traitement ;
- world/ : districts, routes, bâtiments, végétation et streaming ;
- vehicle/ : données des modèles, assemblage, contrôleur, physique et collisions ;
- character/ : modèle pilote et animations ;
- input/ : clavier, tactile, manette et remappage ;
- camera/ : caméras et suivi ;
- audio/ : mixage et sons ;
- ui/ : menus, HUD, carte et notifications ;
- gameplay/ : missions, économie, inventaire et progression ;
- persistence/ : sauvegardes locales puis serveur ;
- tests/ : validations automatisées et scénarios.

Cette réorganisation doit être progressive. Ne pas déplacer tous les fichiers en une seule opération. Garder des interfaces simples entre modules et documenter les responsabilités.

### Bonnes pratiques
- Constantes de configuration centralisées.
- Données des véhicules séparées du code de conduite.
- Gestion propre des ressources GPU : géométries, matériaux, textures, sons.
- Éviter les allocations temporaires massives dans la boucle d'animation.
- Instancing pour les objets répétés.
- Éviter les références globales non maîtrisées.
- Gérer les erreurs de chargement et proposer un message à l'utilisateur.
- Nettoyer les événements et ressources lorsqu'une scène est quittée.
- Ne pas stocker de secret, mot de passe ou clé privée dans le client ou le dépôt.
- Utiliser des dépendances versionnées et documenter les mises à jour.

## 16. Performances et stabilité

Définir des budgets cibles, puis les mesurer sur des appareils de référence :
- viser 60 images/seconde sur un ordinateur moyen lorsque possible ;
- viser au moins 30 images/seconde stables sur mobile compatible ;
- limiter les chutes brutales de fréquence ;
- réduire les appels de rendu, objets visibles et ombres à distance ;
- utiliser LOD, culling, instancing, textures compressées et chargement progressif ;
- afficher un indicateur debug de FPS, temps CPU/GPU estimé, objets visibles et mémoire si disponible ;
- détecter la perte de contexte WebGL et afficher une procédure de récupération ;
- suspendre ou réduire la simulation lorsque l'onglet est masqué ;
- éviter les fuites mémoire après plusieurs retours au menu.

Ces objectifs sont des cibles de test, pas des garanties sur chaque appareil.

## 17. Sauvegardes, comptes et multijoueur

### Sauvegardes locales
Commencer par une sauvegarde locale versionnée et validée : véhicules possédés, véhicule actif, couleurs, paramètres et progression. Prévoir migration de format, valeurs par défaut et récupération si le fichier est corrompu.

### Comptes et sauvegardes en ligne
GitHub Pages héberge un site statique : il ne fournit pas à lui seul un serveur de comptes, de bases de données ou de jeu multijoueur. Avant de développer comptes ou multijoueur, sélectionner et documenter un backend adapté, avec règles de sécurité et coûts connus. Ne jamais exposer de clé secrète dans le code navigateur.

### Multijoueur
À développer après stabilisation du solo :
- salons ou sessions de jeu ;
- position des joueurs synchronisée ;
- interpolation et correction douce des mouvements ;
- limites de fréquence et validation serveur ;
- protection contre usurpation de données de progression ;
- signalement et outils de modération simples ;
- respect de la vie privée et collecte minimale de données ;
- option solo pleinement jouable même si le serveur est indisponible.

Ne pas simuler un multijoueur par des PNJ en prétendant que ce sont de vrais joueurs.

## 18. Sécurité, confidentialité et propriété intellectuelle

- Aucune collecte personnelle inutile.
- Pas de chat ouvert sans modération conçue au préalable.
- Aucun secret dans le code client.
- Valider les données d'entrée et les sauvegardes.
- Utiliser des dépendances et assets avec licences compatibles.
- Tenir un fichier ASSET-LICENSES.md indiquant source, auteur, licence et attribution requise pour chaque ressource externe.
- Ne pas extraire ni réutiliser les fichiers internes des jeux Roblox de référence.
- Créer des modèles originaux et des marques fictives, sauf autorisation explicite pour les marques réelles.

## 19. Tests et critères d'acceptation

Une fonctionnalité est « terminée » uniquement si :
1. elle fonctionne dans le navigateur cible ;
2. son interface est utilisable ;
3. elle n'entraîne pas de régression des fonctions existantes ;
4. elle fonctionne au clavier et, selon le cas, au tactile et à la manette ;
5. les erreurs principales sont gérées ;
6. elle est documentée ;
7. les tests associés sont passés.

### Batterie de tests de régression à chaque livraison
- Le site démarre sans erreur bloquante.
- Le menu principal s'affiche.
- Le bouton Jouer lance la session.
- La trottinette se déplace, tourne, freine et s'arrête.
- Les collisions empêchent de traverser les éléments solides.
- Le bouton caméra change de vue.
- La pause, la reprise et le retour au menu fonctionnent.
- Le garage et les couleurs fonctionnent et persistent comme prévu.
- Les paramètres sont appliqués.
- Le HUD, la mini-carte et l'horloge s'actualisent.
- Les commandes tactiles ne restent pas bloquées après un doigt levé, une annulation de toucher ou un changement d'onglet.
- Le remappage clavier refuse les conflits, sauvegarde les choix, permet d'annuler la capture et de rétablir les valeurs par défaut.
- Les commandes tactiles restent lisibles sur téléphone étroit, téléphone paysage et tablette.
- Une manette déconnectée ne bloque pas la conduite.
- Le redimensionnement et les orientations d'écran ne cassent pas l'interface.
- Aucun chargement de ressource essentiel ne reste silencieux ou sans message.

### Validation visuelle
Prendre des captures du même emplacement et du même cadrage pour comparer les versions : menu, garage, catalogue, missions, paramètres, vue pilote à la première personne, cadrage du guidon et du tableau de bord, intersection, bâtiments de près, quartier au loin, pluie et nuit. Vérifier la cohérence de la palette, la hiérarchie visuelle, les contrastes, la lisibilité, les animations, les proportions, les ombres, l'absence de scintillement, les collisions et les défauts de géométrie.
Le design ne peut être considéré comme terminé sur la seule base de tests CSS : il doit aussi être évalué visuellement dans le navigateur, sur grand écran, téléphone et tablette. Les captures doivent confirmer une finition homogène, une composition équilibrée, des textes lisibles, des composants bien alignés et une intégration harmonieuse du HUD avec la scène 3D.

## 20. Plan de développement obligatoire

Ne pas essayer de tout produire en une seule modification. Chaque phase doit se terminer par une version jouable, des tests et un commit.

### Phase 0 — Audit et sécurisation
- Lire le code complet et ce cahier des charges.
- Identifier les fonctions, dépendances, assets et workflows.
- Vérifier les erreurs console et les étapes GitHub Actions.
- Créer une sauvegarde Git propre et établir une baseline de tests.
- Corriger les erreurs bloquantes sans réécriture globale.

**Sortie attendue :** inventaire technique, liste des bugs et plan de modifications.

### Phase 1 — Conduite de qualité
- Séparer progressivement contrôles et modèle dynamique.
- Mettre en place une simulation temporelle stable.
- Améliorer inertie, direction, freinage, adhérence, collisions et suspension.
- Relier le châssis, les roues et le pilote à la simulation.
- Tester clavier, manette et tactile.

**Sortie attendue :** une seule trottinette très agréable à conduire et stable, avec tests documentés.

### Phase 2 — Modèle et animations
- Améliorer le scooter et son pilote.
- Ajouter matériaux détaillés, pièces mécaniques et animations cohérentes.
- Améliorer le tableau de bord, les feux et les sons.
- Ajouter plusieurs vues caméra.

**Sortie attendue :** véhicule et pilote crédibles vus de près et en mouvement.

### Phase 3 — Zone pilote haut de gamme
- Reconcevoir proprement les rues et les îlots.
- Améliorer bâtiments, trottoirs, routes, signalétique, végétation et mobilier.
- Ajouter collisions et points d'intérêt cohérents.
- Optimiser l'affichage à distance.

**Sortie attendue :** quartier compact, beau, complet, cohérent et entièrement parcourable.

### Phase 4 — Garage et catalogue
- Garage 3D interactif.
- Plusieurs modèles originaux de trottinettes.
- Achat avec crédits de jeu, sélection, peinture, accessoires et pièces.
- Comparaison et sauvegarde des configurations.

**Sortie attendue :** cycle complet choisir, personnaliser, conduire et retrouver son véhicule.

### Phase 5 — Activités et progression
- Missions de livraison et d'exploration.
- Carte, itinéraires, récompenses et économie.
- Progression et déblocage des régions.
- Tests anti-duplication et sauvegarde locale.

**Sortie attendue :** boucle de jeu complète et agréable en solo.

### Phase 6 — Monde vivant et ambiance
- Trafic, piétons avec comportements simples.
- Météo, jour/nuit, sons d'ambiance et éclairages.
- Commerces et interactions utiles.
- Optimisation selon la densité.

**Sortie attendue :** quartier vivant, stable et crédible.

### Phase 7 — Extension du monde
- Construire les régions une par une.
- Ajouter routes et connexions logiques.
- Streaming ou chargement progressif.
- Ajouter activités adaptées à chaque région.

**Sortie attendue :** monde ouvert élargi sans perte de qualité ni de performance.

### Phase 8 — Habitations, événements et fonctionnalités sociales
- Maisons, garages personnels et décoration.
- Événements et défis sur espaces adaptés.
- Préparer l'architecture de sauvegardes serveur.

**Sortie attendue :** progression durable avec lieux personnels et contenu renouvelé.

### Phase 9 — Backend et multijoueur
- Choisir un fournisseur backend après comparaison documentée.
- Comptes facultatifs, sauvegardes serveur et sessions multijoueur.
- Sécurité, confidentialité et modération.
- Tests de charge et comportement en cas de panne.

**Sortie attendue :** multijoueur réel, fiable et facultatif.

### Phase 10 — Polissage et publication
- Tests sur plusieurs navigateurs et appareils.
- Réduire bugs, temps de chargement et défauts visuels.
- Optimiser taille des ressources et performances.
- Mettre à jour README, changelog, licences et captures.
- Déployer et vérifier le site publié.

**Sortie attendue :** version publique stable dont les fonctions annoncées ont toutes été vérifiées.

## 21. Organisation GitHub

Le dépôt GitHub est la source unique du projet. Conserver les fichiers lisibles et les versions historiques.

Structure cible progressive, à adapter sans déplacement massif :

    E-Scooter-World/
    ├── .github/workflows/
    ├── docs/
    │   ├── CAHIER-DES-CHARGES-MAITRE.md
    │   ├── ROADMAP.md
    │   └── TESTS.md
    ├── assets/
    │   ├── models/
    │   ├── textures/
    │   ├── audio/
    │   └── fonts/
    ├── src/
    │   ├── core/
    │   ├── rendering/
    │   ├── world/
    │   ├── vehicle/
    │   ├── character/
    │   ├── input/
    │   ├── camera/
    │   ├── audio/
    │   ├── ui/
    │   ├── gameplay/
    │   └── persistence/
    ├── tests/
    ├── index.html
    ├── styles.css
    ├── start.bat
    ├── README.md
    ├── CHANGELOG.md
    └── ASSET-LICENSES.md

- Commits courts avec messages décrivant le changement.
- Ne jamais committer des fichiers générés, caches, secrets ou archives temporaires inutiles.
- Utiliser des branches de fonctionnalité quand un changement est important, puis intégrer après tests.
- Garder le workflow Pages séparé du code de jeu et vérifier ses permissions.
- Vérifier les logs d'Actions et l'URL publiée après chaque déploiement.
- Mettre à jour le README et le changelog à chaque version importante.

## 22. Définition finale de « meilleur que les références »

Ne pas se contenter d'une impression ou d'une promesse. Évaluer le jeu avec une grille documentée :

| Critère | Condition de validation |
| --- | --- |
| Conduite | Contrôle stable, prévisible et différencié par véhicule |
| Suspension | Réaction cohérente aux reliefs, sans oscillation artificielle |
| Animations | Pilote et roues synchronisés, absence de glissement visible |
| Modèles | Véhicules détaillés, proportions cohérentes, pièces distinctes |
| Environnement | Routes, bâtiments et mobilier sans défauts majeurs |
| Monde | Régions connectées et points d'intérêt utiles |
| Vie | Circulation et piétons crédibles, sans comportements absurdes |
| Gameplay | Garage, économie, missions et progression réellement jouables |
| Interface | Lisible, cohérente et complète sur chaque format |
| Performance | Mesures sur appareils cibles et réglages adaptatifs |
| Stabilité | Batterie de tests de régression réussie |
| Originalité | Assets propres ou correctement licenciés, identité distincte |

**La cible n'est pas atteinte tant que les systèmes essentiels ne sont pas développés, testés et documentés.** Si une limite technique, de temps, de budget ou de plateforme empêche une fonction, l'assistant doit l'expliquer et proposer une étape réaliste plutôt que prétendre l'avoir terminée.

---

## Sources des références

- [Drive A Kukirin — page officielle Roblox](https://www.roblox.com/games/71704434889758/Drive-A-Kukirin)
- [Scooter Horizon — page officielle Roblox](https://www.roblox.com/games/73823863661992/Scooter-Horizon)

## Règle de clôture

À chaque session de développement, terminer par un bref compte rendu :
- fichiers modifiés ;
- fonctionnalités ajoutées/améliorées ;
- éléments existants préservés ;
- tests réellement exécutés et résultats ;
- limites ou bugs restant à résoudre ;
- commit GitHub créé ;
- statut du déploiement Pages.

Ne jamais présenter une tâche comme terminée si son code a été écrit mais n'a pas été vérifié.


## Extension 0.4.8 — boucle d'exploration type jeu d'aventure

- 12 jetons de collection visibles dans la zone, animés, placés sur des points de découverte et récupérés au contact du joueur.
- Chaque jeton donne crédits et XP ; la collecte est sauvegardée dans le profil solo et ne peut pas être payée deux fois.
- Badges de progression : première collecte, six jetons, collection complète et distance totale parcourue.
- Mission « La chasse aux jetons » : cinq collectes requises, bonus distinct et mission marquée terminée.
- Course urbaine chronométrée : cinq checkpoints à travers le quartier puis retour au départ ; arches visibles durant la course, temps live, record personnel persistant, récompense crédits/XP.
- Points d'intérêt à explorer : place urbaine et station de recharge.
- Interface affiche collection, badges et course ; mini-carte aide à repérer les collectibles.
- Le profil reste local, aucun faux multijoueur ni classement en ligne n'est affiché.
- Critères de test : collecte sans doublon, sauvegarde/rechargement, seuils de badges, mission de collection, départ/annulation/fin de course, temps et record, récompense unique, tactile/PC et mini-carte.
