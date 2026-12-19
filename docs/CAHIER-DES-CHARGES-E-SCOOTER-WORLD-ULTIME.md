# E-SCOOTER WORLD — CAHIER DES CHARGES MAÎTRE ULTIME
## Vision, audit, systèmes, qualité, feuille de route et critères d'acceptation
**Version 1.0 — 19 décembre 2026**  
**Projet : E-Scooter World — simulateur de trottinettes électriques 3D sur navigateur**  
**Référence de direction : ProRiders [BETA] sur Roblox, créé par briz_developer. Référence d'expérience et de richesse, sans copier ses modèles, textures, scripts, carte, interface ou éléments propriétaires.**

---

# 0. Objectif et engagement de qualité

E-Scooter World doit devenir un jeu de conduite et de vie urbaine en trottinette électrique qui donne envie de rouler, explorer, collectionner, personnaliser et progresser pendant des heures. Le projet ne doit pas se limiter à une démo de conduite sur une petite route avec quelques menus.

L'ambition est de rivaliser avec les meilleurs jeux de trottinettes accessibles en ligne et, sur certains points, de proposer une expérience plus riche : conduite convaincante, modèles détaillés, grande ville vivante, activités diversifiées, personnalisation profonde, progression durable, optimisation, interface moderne et mises à jour régulières.

**Règle essentielle : ne jamais ajouter un système juste pour afficher une fonctionnalité dans un menu. Chaque élément doit réellement fonctionner, être relié au reste du jeu, avoir une utilité et être testé.**

Ce document est un objectif de production, pas une promesse que toutes les fonctionnalités seront instantanément réalisables. Chaque grande fonctionnalité doit être livrée par étapes, vérifiée, optimisée puis enrichie.

# 1. Audit obligatoire avant les gros changements

Avant de refondre un système, inspecter la version exacte du dépôt et faire un inventaire précis :
- structure du projet, fichiers, scripts, dépendances, scènes et ressources ;
- état des menus, HUD, garage, missions, commandes et sauvegarde ;
- modèle 3D actuel de chaque trottinette : géométrie, roues, fourche, guidon, deck, freins, suspensions, lumières, écran et matériaux ;
- état réel de la physique : accélération, vitesse, freinage, virage, adhérence, pente, suspension, saut et wheelie ;
- construction de la ville : routes, trottoirs, bâtiments, intersections, éclairage, décoration, zones jouables et limites ;
- système de progression, argent, niveau, achats, missions, collecte, garage et déblocages ;
- prise en charge PC, clavier AZERTY/QWERTY, souris, manette, mobile et tablette ;
- bugs visuels, erreurs console, performances, temps de chargement, perte de sauvegarde et incohérences d'interface.

Pour chaque problème, enregistrer : gravité, fréquence, fichier/système concerné, reproduction, correction proposée, test de non-régression et statut. Ne pas supprimer une fonctionnalité existante sans comprendre ses dépendances et prévoir son remplacement.

# 2. Vision globale et boucle de jeu

## 2.1 Boucle principale
1. Le joueur arrive dans un monde urbain accueillant et lisible.
2. Il choisit une trottinette dans son garage et configure ses commandes.
3. Il roule librement, découvre des quartiers et des points d'intérêt.
4. Il accepte des missions, courses, livraisons, défis ou activités.
5. Il gagne de l'argent, de l'expérience, des pièces et des récompenses.
6. Il améliore ou achète des trottinettes, débloque des zones, accessoires et activités.
7. Il personnalise son garage et son véhicule, puis revient explorer avec un nouveau but.

## 2.2 Identité
- Univers original nommé **E-Scooter World**, avec une ville fictive cohérente.
- Simulation accessible : sensation réaliste mais commandes compréhensibles.
- Monde ouvert sans murs invisibles arbitraires partout ; limites naturelles et transitions propres.
- Qualité visuelle premium, HUD élégant, couleurs lisibles, animations propres.
- Le jeu doit rester amusant même sans mission active.
- S'inspirer des idées générales des jeux de référence, créer ses propres véhicules, lieux, interfaces, noms, missions et identité artistique.

# 3. Conduite — priorité absolue

La conduite est le cœur du jeu. Si elle ne donne pas une sensation satisfaisante, le reste ne compensera pas.

## 3.1 Modèle de déplacement
Créer un système cohérent, paramétrable par véhicule, avec :
- accélération progressive selon puissance, poids, batterie, mode et pente ;
- vitesse maximale propre à chaque modèle et configuration ;
- frein moteur / relâchement des gaz ;
- freinage avant et arrière avec équilibre et distance de freinage crédibles dans le cadre du jeu ;
- marche arrière lente, contrôlée et désactivable selon véhicule ;
- inertie, masse, transfert de charge et résistance au roulement ;
- adhérence différente selon asphalte, pavés, route humide, terre, herbe et surfaces spéciales ;
- gestion de pente et de montée / descente ;
- direction plus vive à basse vitesse et plus stable à haute vitesse ;
- limite de braquage, rayon de virage et stabilité selon empattement ;
- animation de la roue avant, de la roue arrière, de la fourche, du deck et du guidon ;
- petites vibrations, impacts et retours visuels selon revêtement ;
- freinage d'urgence, glissement de jeu contrôlé et récupération de stabilité ;
- collision avec bordures, obstacles et véhicules sans traverser les objets.

La simulation doit rester prévisible et plaisante. Ne pas faire glisser le véhicule sans raison, ne pas le faire rebondir de façon absurde, ne pas accélérer brutalement au démarrage ni téléporter le joueur lors des collisions.

## 3.2 Suspension et sensations
- Fourche avant animée avec compression et détente.
- Suspension arrière si le modèle en possède une.
- Roues qui tournent selon la vitesse réelle.
- Déformation visuelle limitée du châssis lors des accélérations, freinages et bosses.
- Pilote virtuel / posture si un avatar est ajouté : mains au guidon, jambes cohérentes, inclinaison progressive.
- Camera shake subtil et désactivable, jamais excessif.
- Effets de vitesse progressifs, sans rendre la route illisible.
- Sons liés au régime, vitesse, freinage, moteur, roulement et impacts.
- Réglage d'intensité de caméra et d'effets pour confort visuel.

## 3.3 Wheelie / roue avant levée — système complet
La figure doit être une vraie mécanique jouable et visuellement lisible, pas seulement une rotation du modèle.
- Commande dédiée, maintenue ou configurable.
- Déclenchement soumis à des conditions de vitesse, accélération et modèle.
- Charge / montée progressive de la figure.
- Angle de levée variable et plafonné par véhicule et réglage.
- Centre de gravité et transfert de poids simulés de manière arcade-réaliste.
- Contrôle de l'équilibre via une touche ou une combinaison simple.
- Progression de l'angle, stabilité et durée sans animation saccadée.
- Perte d'équilibre fictive si le joueur force trop, avec récupération douce et feedback clair.
- Relâchement de la commande : baisse graduelle de la roue avant et retour de la suspension.
- Freinage ou coupure des gaz : aide à la récupération.
- Direction et posture du pilote qui réagissent pendant la figure.
- Animation visible de la roue, fourche, châssis, guidon, pilote et caméra cockpit.
- Indicateur discret de stabilité / équilibre, sans HUD surchargé.
- Score optionnel de style : durée, fluidité, contrôle et variété de figures, sans imposer de stunt pour progresser.
- Défis de figure dans des zones dédiées du monde fictif.
- Paramètres d'accessibilité : figure simplifiée, stabilisation assistée, désactivation caméra dynamique.
- Tests sur plusieurs scooters, vitesses, framerate et contrôles clavier / manette / tactile.

## 3.4 Autres figures et mouvements de jeu
- Petit saut arcade sur reliefs ou rampes de zones de loisir.
- Réception stable, suspension et caméra qui amortissent le mouvement.
- Défis de parcours et de précision.
- Pas de figures qui permettent de traverser bâtiments ou routes, pas d'animation qui bloque le joueur.

# 4. Trottinettes 3D — objectif de qualité premium

Les scooters sont des objets vedettes. Chaque modèle doit être immédiatement reconnaissable et suffisamment détaillé pour être admiré au garage et en cockpit.

## 4.1 Modélisation de chaque véhicule
Chaque scooter doit avoir :
- silhouette fidèle à son design fictif / modèle de référence autorisé ;
- deck détaillé, grip antidérapant, bordures et visserie visible ;
- pneus avec profil et flancs, jantes, moyeu, axes et rotation ;
- fourche, garde-boue, suspension, bras arrière si applicable ;
- guidon avec poignées, leviers, câbles et commandes ;
- écran de bord avec vitesse, batterie, mode et informations utiles ;
- phare avant, feu arrière, clignotants si prévus, réflecteurs ;
- freins, disques, étriers et câbles modélisés de façon lisible ;
- textures PBR cohérentes : métal, plastique, caoutchouc, verre, peinture ;
- logos originaux du jeu, plaques ou badges personnalisables ;
- éléments qui bougent vraiment lorsque c'est pertinent : roues, direction, suspension, éclairage, affichage.

Les détails doivent rester bien proportionnés. Éviter les pièces flottantes, roues qui ne touchent pas le sol, vis traversant les carénages, câbles qui disparaissent dans le vide, pièces inversées, surfaces noires non voulues et textures étirées.

## 4.2 Cockpit première personne
- Vue installée naturellement au guidon, sans caméra dans le deck ni dans le pilote.
- Guidon et poignées visibles à une échelle crédible.
- Écran de vitesse réellement lié à la vitesse de jeu et au mode sélectionné.
- Batterie, mode, éclairage et avertissements visibles.
- Mains / bras du pilote si un avatar cockpit est ajouté, alignés sur les poignées.
- Direction visible quand le joueur tourne.
- Suspension et wheelie perceptibles sans mouvements de caméra extrêmes.
- Possibilité de libérer et réactiver le regard à la souris sans perdre les interactions HUD.
- Caméra de descente / remontée seulement si l'arrêt et l'animation sont cohérents ; priorité ultérieure à un vrai avatar qui descend et marche plutôt qu'un simple changement de caméra.

## 4.3 Catalogue et identité de conduite
- Scooters d'entrée de gamme, urbains, puissants, tout-terrain, premium et modèles de compétition fictifs.
- Chaque véhicule a une fiche : puissance arcade, vitesse de pointe, accélération, freinage, poids, autonomie, suspension, adhérence, prix et niveau requis.
- Chaque scooter possède une conduite distincte : pas simplement une texture différente.
- Modèles évolutifs : version stock, personnalisée, améliorée, visuellement modifiée.
- Possibilité de comparer les statistiques avant achat.
- Présentation au garage sur podium avec rotation, éclairage, détails et vue rapprochée.
- Essai gratuit / zone de test avant achat quand cela est possible.

# 5. Monde ouvert — grande ville vivante

La carte doit être conçue comme une ville crédible et non comme une collection de maisons posées au hasard.

## 5.1 Plan de la ville
Créer une ville originale de grande taille, organisée en quartiers distincts :
- centre-ville dense, commerces, immeubles, places, rues piétonnes et carrefours ;
- quartier résidentiel avec maisons, jardins, écoles fictives et rues calmes ;
- zone commerciale avec grandes boutiques, parkings, stations et entrepôts ;
- promenade de bord de mer, plage, port et chemins panoramiques ;
- collines, routes sinueuses, belvédères et quartiers en hauteur ;
- périphérie, zone industrielle, dépôts et pistes de loisirs ;
- boulevard large et voie rapide / autoroute fictive, avec accès et sorties lisibles ;
- parc, forêt urbaine, pistes cyclables, zones de repos et parcours dédiés ;
- garages, ateliers, magasins de pièces et points de recharge ;
- zones secrètes, raccourcis, tunnels, ponts et points de vue à découvrir.

## 5.2 Cohérence architecturale
- Bâtiments construits avec une logique : portes, fenêtres, toiture, escaliers, balcons et accès.
- Aucun toit inversé, trou non expliqué, mur flottant, maison sans entrée ou objet placé sans raison.
- Respect de l'échelle : largeur de voie, hauteur de trottoir, taille des portes, mobilier et véhicules.
- Variété des silhouettes, matériaux, couleurs et styles par quartier.
- Façades et intérieurs visibles dans les zones importantes.
- Les maisons / commerces importants doivent être accessibles ou clairement décoratifs.
- Signalisation, marquage au sol, feux, passages piétons, bordures et panneaux cohérents.
- Éclairage diurne / nocturne, fenêtres éclairées, lampadaires et enseignes.
- Végétation bien implantée : racines au sol, arbres sans collision absurde, plantes variées.
- Décoration modérée : pas de surpopulation d'objets ni d'effets qui gênent la visibilité.

## 5.3 Routes et circulation
- Routes avec plusieurs largeurs, voies, intersections et marquages.
- Trottoirs et accès aux bâtiments.
- Pentes, dos-d'âne, bordures, ronds-points, feux et carrefours.
- Routes principales, secondaires et raccourcis.
- Signalisation directionnelle vers les quartiers.
- Zones de circulation apaisée et zones de défi.
- Détection fiable de surface et de collision.
- Éviter les virages qui mènent dans un mur, les routes interrompues sans raison et les intersections impossibles.
- Les routes doivent être reliées par un réseau continu et testable.

## 5.4 Vie de la ville
- PNJ piétons qui marchent sur trottoirs et traversent aux endroits prévus.
- PNJ qui attendent, discutent, entrent dans des commerces ou réagissent au passage du joueur.
- Circulation de voitures en IA simple, avec voies, feux et ralentissements.
- Ambiance sonore par quartier : circulation, mer, parc, ville, atelier.
- Événements de ville : course du jour, livraison urgente, marché, rassemblement ou activité saisonnière.
- Population adaptée aux performances ; les PNJ éloignés ont une simulation simplifiée.
- Le monde reste cohérent quand le joueur s'éloigne : missions, véhicules et état des lieux ne doivent pas se réinitialiser de manière incohérente.

# 6. Véhicules futurs : voitures, motos et autres

Prévoir une architecture qui permettra d'ajouter plus tard :
- voitures de circulation et voitures conduisibles ;
- motos et scooters thermiques fictifs si le thème évolue ;
- vélos, véhicules utilitaires et véhicules de mission ;
- garages multi-véhicules et choix du véhicule actif ;
- physique et commandes propres à chaque catégorie ;
- entrées / sorties, sièges, cockpit, animation de pilote et caméra ;
- circulation IA, stationnement, garages et missions dédiées.

**Important :** ne pas implémenter voitures et motos avant que la conduite scooter, le monde, les collisions et l'architecture soient stables. Concevoir les systèmes pour être extensibles maintenant, les ajouter en phase ultérieure.

# 7. Police, circulation et événements d'action fictifs

Système de gameplay urbain optionnel, à développer après la ville et la circulation :
- véhicules de police fictifs, apparence, sirène et éclairage ;
- zones de contrôle, radar de vitesse et infractions de jeu ;
- avertissement, amende virtuelle, perte temporaire de réputation ou mission spéciale ;
- comportements de police lisibles et équilibrés, sans poursuite injuste ni spawn devant le joueur ;
- possibilité de missions de sécurité routière, livraison réglementée ou course encadrée ;
- événements désactivables dans les paramètres et clairement fictionnels.

# 8. Garage, atelier et personnalisation

## 8.1 Garage personnel
- garage accessible depuis la ville ou menu principal ;
- emplacement d'exposition pour chaque véhicule ;
- collection persistante et véhicule favori ;
- rangement, sélection, vente ou échange selon économie équilibrée ;
- décor et éclairage propres ;
- aperçu avant/après amélioration ;
- plusieurs emplacements de garage à débloquer à long terme.

## 8.2 Personnalisation esthétique
- couleurs principales et secondaires ;
- peinture mate, brillante, métallisée et finitions ;
- stickers / livrées originales, bandes, motifs, numéros ;
- LED, éclairage d'ambiance et couleurs autorisées ;
- poignées, garde-boue, accessoires fictifs selon véhicule ;
- jantes et pneus visuels ;
- plaque, nom du scooter et emblème de joueur ;
- aperçu en temps réel, rotation et zoom ;
- sauvegarde de plusieurs configurations.

## 8.3 Atelier mécanique de jeu
- moteur, batterie, pneus, freins, suspension, contrôleur, transmission fictive et pièces compatibles ;
- niveau, coût, gain et compromis de chaque pièce ;
- pièces non compatibles signalées avant achat ;
- installation, désinstallation et comparaison ;
- tuning avancé avec réglages d'accélération, limite de vitesse, freinage, adhérence et suspension ;
- limites et avertissements purement simulés dans le jeu ;
- système d'usure arcade facultatif, réparation simple et prix lisible ;
- ne pas permettre un montage qui rend le scooter injouable ou impossible à contrôler.

# 9. Batterie, recharge et énergie
- batterie affichée en pourcentage et autonomie estimée ;
- consommation liée à accélération, vitesse, mode, pente, poids et réglage ;
- récupération éventuelle très limitée et explicable ;
- stations de recharge placées dans plusieurs quartiers ;
- interface de recharge avec progression, coût et fin de recharge ;
- possibilité de choisir une recharge rapide ou lente dans l'économie fictive ;
- faible batterie : avertissement visuel / sonore et réduction douce de puissance ;
- pas de coupure brutale au milieu de la route ;
- gestion de la batterie sauvegardée si elle fait partie de la progression, ou réinitialisée clairement entre sessions si c'est le choix de design.

# 10. Modes de vitesse et réglages
- ECO : vitesse plus basse, accélération douce, consommation réduite.
- NORMAL : équilibre entre vitesse, réponse et autonomie.
- SPORT / BOOST : accélération et vitesse plus élevées, consommation et instabilité de jeu plus fortes.
- mode personnalisé pour joueurs avancés.
- limites propres au modèle et aux améliorations.
- HUD, cockpit et fiche garage doivent toujours afficher le mode réel.
- boutons clavier, tactile et manette remappables.
- transition entre modes propre, sans téléportation de vitesse ni bug d'accélération.

# 11. Missions, activités et progression

## 11.1 Missions principales
- livraison de nourriture, colis et courses de magasin ;
- missions de déplacement entre quartiers ;
- trajets chronométrés et checkpoint races ;
- missions d'exploration, photos et découverte ;
- défis de conduite précise, slalom et freinage ;
- activités de collecte ;
- missions d'atelier, test de scooter ou livraison de pièces ;
- missions de PNJ avec petites histoires ;
- événements temporaires et missions quotidiennes ;
- objectifs de long terme et collection.

## 11.2 Qualité d'une mission
Chaque mission doit afficher :
- titre, description, difficulté et récompense ;
- lieu de départ et destination sur carte / minimap ;
- étapes, distance et temps indicatif ;
- progression visible ;
- conditions de réussite et d'échec compréhensibles ;
- possibilité d'abandonner / reprendre selon le type ;
- récompense délivrée une seule fois ;
- sauvegarde de l'état si la mission doit survivre au changement de zone.

## 11.3 Progression du joueur
- expérience et niveaux ;
- argent et compte bancaire fictif ;
- réputation de conducteur ;
- catégories de licences / compétences ;
- déblocage de scooters, pièces, quartiers, défis et garage ;
- succès / badges ;
- statistiques : distance, missions, courses, scooters possédés, temps de jeu, records ;
- progression équilibrée, sans répétition obligatoire excessive.

# 12. Téléphone intégré au jeu

Créer un téléphone original, utilisable pendant l'exploration avec pause / réduction de contrôle adaptée.

Applications prévues :
- carte complète et GPS ;
- garage et catalogue de scooters ;
- boutique de pièces ;
- missions / activités ;
- banque et portefeuille ;
- messages et contacts de PNJ ;
- liste d'amis / joueurs si multiplayer ultérieur ;
- paramètres de véhicule et commandes ;
- statistiques et succès ;
- notifications de mission, événement ou achat ;
- photos / album d'exploration si la fonction est développée.

Le téléphone doit être fluide, lisible, compatible écran large et petit écran, avec boutons fermables et aucune superposition bloquant la conduite.

# 13. Carte, GPS et exploration
- minimap toujours lisible, position et direction du joueur ;
- carte plein écran avec quartiers, routes, points d'intérêt et missions ;
- filtres : garage, boutique, recharge, course, mission, zone secrète ;
- waypoint avec ligne / distance / direction ;
- recalcul si le joueur s'éloigne de l'itinéraire ;
- navigation qui évite les impasses et points inaccessibles ;
- découverte progressive des lieux ;
- légende, zoom et contrôle souris / tactile ;
- aucun marqueur qui masque la route ou la trottinette.

# 14. Interface et expérience utilisateur
- menu principal premium avec jouer, garage, missions, réglages et aide ;
- HUD de conduite minimaliste mais complet ;
- vitesse en km/h par défaut, unité configurable ;
- mode, batterie, mission, minimap et notifications ;
- affichage cockpit relié à l'état de jeu ;
- boutons adaptés au clavier, souris, tactile et manette ;
- confirmation pour achat coûteux / vente / remise à zéro ;
- messages courts, compréhensibles, non intrusifs ;
- menus accessibles sans quitter la partie inutilement ;
- navigation cohérente et retour arrière toujours disponible ;
- transitions animées mais rapides ;
- option HUD simplifié, taille du texte et contraste ;
- localisation française d'abord, architecture prête pour d'autres langues.

# 15. Commandes multiplateformes et remappage

## PC — AZERTY par défaut
- Z : accélérer
- S : freiner
- Q : tourner à gauche
- D : tourner à droite
- Espace : wheelie / roue avant levée
- 1 : ECO
- 2 : NORMAL
- 3 : SPORT BOOST
- Échap : pause
- Souris : regard libre, avec bouton pour verrouiller / libérer la caméra
- Flèches directionnelles en commandes alternatives

## Réglages des commandes
- liste de toutes les actions ;
- cliquer sur une action puis appuyer sur la touche voulue ;
- affichage clair de la touche actuelle ;
- détection des conflits ;
- possibilité de réinitialiser aux valeurs par défaut ;
- sauvegarde locale ;
- annulation de capture par Échap ;
- aucune touche importante ne doit être impossible à remapper ;
- commandes affichées dans tutoriel, HUD et aide toujours à jour après changement.

## Mobile / tablette
- accélération et freinage tactiles ergonomiques ;
- boutons directionnels ou joystick ;
- wheelie, saut, mode vitesse et pause ;
- taille, transparence et position réglables ;
- contrôles qui n'obstruent pas trop la route ;
- support paysage et portrait si l'interface le permet ;
- gestes de caméra séparés des boutons de conduite ;
- prévention des touches fantômes et des appuis qui restent bloqués.

## Manette
- accélération et freinage sur gâchettes ;
- direction au stick ;
- wheelie et saut sur boutons ;
- menu, carte et téléphone navigables ;
- dead zone, sensibilité et vibration réglables ;
- détection de déconnexion et retour clavier / tactile.

# 16. Sons et ambiance
- sons de moteur différents selon scooter et puissance ;
- accélération, relâchement, freinage, roues, suspension et impacts ;
- son cockpit plus étouffé / extérieur selon caméra ;
- ambiance ville, trafic, mer, vent, parc, tunnel et atelier ;
- sons d'interface courts et premium ;
- sirènes et sons de missions si systèmes ajoutés ;
- options volume général, moteur, environnement, musique et interface ;
- sons qui suivent la distance et la direction ;
- éviter les boucles répétitives, sons trop forts et coupures.

# 17. Graphismes et éclairage
- matériaux PBR cohérents ;
- textures nettes sans répétition visible excessive ;
- ombres de contact et ombres directionnelles selon qualité ;
- éclairage de jour, soirée, nuit et lever / coucher de soleil ;
- ciel et atmosphère adaptés à la météo ;
- reflets sélectifs sur surfaces pertinentes sans coûter trop cher ;
- éclairage de phares et LED ;
- effets de pluie / brume / poussière en option et modérés ;
- végétation, mobilier, enseignes et bâtiments avec variations ;
- effets de vitesse sobres ;
- réglages qualité faible, moyenne, élevée et ultra ;
- option désactiver ombres, effets, post-process et vibrations ;
- pas d'éblouissement excessif, de pluie opaque ou de particules qui cachent la route.

# 18. Météo et cycle jour/nuit
- cycle diurne configurable ;
- éclairage et ciel progressifs ;
- lampadaires et fenêtres qui s'allument le soir ;
- météo : soleil, nuages, pluie légère, pluie forte éventuellement, brouillard limité ;
- surface humide et grip de jeu ajustés ;
- sons et visibilité liés à la météo ;
- météo qui ne rend pas les missions impossibles ;
- option météo stable pour les joueurs préférant une expérience claire.

# 19. Multijoueur futur
À préparer sans bloquer la version solo :
- joueurs visibles dans la ville ;
- salons / serveurs et limite de population ;
- synchronisation de position, animation, scooter et tenue ;
- course entre amis, défis et classement ;
- garage partagé / exposition ;
- chat sécurisé ou système de messages prédéfinis ;
- invitations et gestion de joueurs ;
- protection contre triche et manipulation de progression ;
- validation côté serveur des achats, récompenses et records ;
- gestion de latence, interpolation et reconnexion ;
- paramètres de confidentialité et signalement ;
- architecture serveur séparée du rendu client.

Le multijoueur ne doit être entrepris qu'après stabilisation des systèmes solo et mise en place d'un serveur fiable.

# 20. Sauvegarde et fiabilité
- sauvegarder niveau, argent, scooters, pièces, missions, paramètres, contrôles et collection ;
- migrations de format de sauvegarde ;
- validation des données chargées ;
- sauvegarde de secours et récupération si fichier corrompu ;
- pas de reset involontaire lors d'une mise à jour ;
- autosave à des moments sûrs et indication de sauvegarde ;
- éviter que les achats ou récompenses soient délivrés deux fois ;
- option export / import local si utile ;
- message clair si le stockage du navigateur est indisponible ;
- données séparées de la configuration de l'interface et de la progression.

# 21. Performance et architecture technique

Le monde doit être grand, mais le jeu doit rester fluide sur des ordinateurs modestes et s'adapter aux appareils mobiles.
- chargement progressif de quartiers / chunks ;
- ne simuler que les éléments proches, simplifier les éléments éloignés ;
- niveaux de détail (LOD) pour bâtiments, véhicules, arbres et PNJ ;
- instancing pour objets répétés ;
- géométries statiques regroupées quand possible ;
- textures compressées et tailles adaptées ;
- limitation du pixel ratio et qualité ajustée à l'appareil ;
- ombres et lumières dynamiques maîtrisées ;
- pooling pour particules, PNJ, voitures et effets ;
- nettoyage de géométries, matériaux et textures inutilisés ;
- chargement initial avec barre de progression ;
- gestion des erreurs et reprise si un asset échoue ;
- éviter les gros scripts monolithiques ; séparer conduite, monde, UI, missions, progression, audio, météo, garage et sauvegarde ;
- paramètres d'équilibrage centralisés ;
- tests unitaires / régression pour les systèmes critiques ;
- mesurer les FPS, draw calls, mémoire, taille des assets et temps de chargement.

## Cibles de performance à vérifier
- cible PC : 60 FPS en qualité recommandée sur machine de référence définie ;
- cible appareils modestes : 30 FPS stable en qualité basse ;
- chargement initial raisonnable, avec progression visible ;
- pas de baisse massive de FPS à l'entrée d'un quartier ;
- contrôles réactifs, sans délai notable ;
- budget mémoire et textures documenté ;
- résultats mesurés sur au moins un PC modeste, un PC moyen et un appareil mobile représentatif avant d'annoncer la compatibilité.

Ces cibles sont des critères de test à atteindre, pas des performances garanties avant mesure.

# 22. Accessibilité et confort
- commandes remappables ;
- taille de HUD et texte ;
- contraste et couleurs accessibles ;
- mode wheelie assisté / conduite plus facile ;
- caméra sans shake et sans mouvements brusques ;
- volume individuel ;
- réduction des effets et animations ;
- tutoriel skippable ;
- vitesse de jeu / difficulté optionnelle dans les défis ;
- contrôle tactile réorganisable ;
- avertissements lisibles et jamais uniquement par couleur.

# 23. Économie et boutique
- économie fictive claire et équilibrée ;
- prix adaptés au temps de jeu ;
- récompenses variées ;
- catalogue avec filtres, fiches, comparaison et essai ;
- achats confirmés et affichage du solde ;
- possibilité de gagner les objets importants en jouant ;
- aucune mécanique pay-to-win obligatoire ;
- aucun bouton trompeur ni dépense réelle sans consentement clair ;
- journal des achats et récompenses ;
- prix et inventaire cohérents entre garage, téléphone et boutique.

# 24. Collectibles, secrets et événements
- objets à collectionner répartis dans les quartiers ;
- récompenses pour collection complète ;
- badges d'exploration et de conduite ;
- endroits secrets accessibles et cohérents ;
- challenges hebdomadaires / saisonniers optionnels ;
- records locaux ;
- objets cosmétiques uniques ;
- journal de découverte ;
- indices et carte de progression ;
- pas de collectibles placés dans des zones inaccessibles ou à travers les murs.

# 25. Tutoriel et onboarding
- écran de bienvenue ;
- choix / aperçu de scooter de départ ;
- explication des commandes PC, mobile et manette ;
- accélération, freinage, direction, regard, wheelie, modes vitesse ;
- apprendre à ouvrir la carte, accepter mission et rejoindre garage ;
- zone de pratique calme et sans trafic intense ;
- tutoriel réactivable dans les paramètres ;
- premiers objectifs gratifiants et non frustrants.

# 26. Qualité artistique et direction
- palette et style unifiés entre menu, HUD, garage et monde ;
- ville avec identité visuelle reconnaissable ;
- scooters avec matériaux et proportions crédibles ;
- éviter les assets génériques mélangés sans cohérence ;
- lumière, ciel, route et bâtiments harmonisés ;
- UI sombre premium avec accent lumineux, mais lisible et accessible ;
- effets spectaculaires réservés aux moments importants ;
- chaque quartier possède sa propre ambiance, architecture et couleur.

# 27. Tests de qualité — aucun système considéré terminé sans test

## Conduite
- accélérer, freiner, tourner, marche arrière, arrêt ;
- différents scooters, modes et upgrades ;
- montée, descente, virage serré, surface mouillée ;
- collisions, bordure, trottoir, saut, wheelie et récupération ;
- contrôles clavier, manette et tactile ;
- changement de véhicule pendant garage et reprise de conduite.

## Monde
- routes connectées et GPS ;
- pas de trous, bâtiments inversés, collision invisible ou passage bloqué ;
- entrée et sortie de quartier ;
- chargement / déchargement des chunks ;
- PNJ et trafic qui ne bloquent pas le joueur ;
- carte, minimap, marqueurs et missions cohérents.

## Progression
- acheter, équiper, améliorer, sauvegarder, charger ;
- argent, XP, missions, récompenses et badges ;
- mission abandonnée, terminée, répétée et relancée ;
- batterie, recharge et garage ;
- migration d'ancienne sauvegarde.

## Interface
- tous les boutons fonctionnent ;
- pas d'UI hors écran ;
- pas de superposition qui bloque les commandes ;
- clavier remappé reflété dans aide et HUD ;
- souris libérée pour menus et capture annulable ;
- responsive PC, tablette et mobile ;
- focus clavier, contraste et tailles.

## Technique
- console sans erreur critique ;
- tests automatiques passés ;
- chargement sans blocage ;
- performance mesurée ;
- assets manquants détectés ;
- sauvegarde résistante ;
- tests après chaque grande modification.

# 28. Roadmap de production — ordre recommandé

## Phase 0 — Audit et base saine
- inspecter repo et jeu existant ;
- corriger bugs critiques ;
- établir tests, version et sauvegarde ;
- documenter commandes, architecture et performances.

## Phase 1 — Conduite et scooters premium
- refondre physique scooter ;
- wheelie complet et équilibré ;
- cockpit, guidon, compteur et animations ;
- modèles 3D et matériaux de qualité ;
- son, suspension, freinage et réglages ;
- valider la conduite avant expansion massive.

## Phase 2 — Quartier pilote riche
- construire un quartier urbain détaillé ;
- routes, trottoirs, intersections, commerces, garage et recharge ;
- PNJ, trafic simple et missions ;
- carte et GPS ;
- optimisation et qualité architecturale.

## Phase 3 — Monde ouvert étendu
- nouveaux quartiers, plage, collines, centre-ville, zone industrielle, parc et voie rapide ;
- réseau routier cohérent ;
- streaming de chunks et LOD ;
- exploration, secrets, météo et jour/nuit.

## Phase 4 — Gameplay et progression
- missions, courses, livraison, collection et événements ;
- économie, XP, niveau, garage et boutique ;
- téléphone, carte, badges, records et récompenses ;
- sauvegarde solide.

## Phase 5 — Tuning et personnalisation
- atelier mécanique ;
- pièces et réglages ;
- livrées, couleurs, LED et accessoires ;
- garages personnalisables et collection.

## Phase 6 — Ville vivante et activités avancées
- PNJ plus riches ;
- trafic IA ;
- missions avec histoires ;
- police et radars fictifs ;
- événements de quartier et challenges.

## Phase 7 — Véhicules supplémentaires
- architecture commune de véhicules ;
- voitures conduisibles ;
- motos ;
- missions et garages adaptés ;
- contrôles et physique dédiés.

## Phase 8 — Multijoueur et services
- serveur autoritaire ;
- synchronisation ;
- courses et exploration entre amis ;
- sauvegarde cloud sécurisée ;
- protection contre abus et triche.

## Phase 9 — Polissage et lancement
- tests sur appareils variés ;
- correction de bugs et optimisation ;
- tutoriel, aide, onboarding et localisation ;
- page de jeu, captures, notes de version ;
- mises à jour et roadmap publique.

# 29. Définition du « jeu prêt »
Le jeu ne doit pas être déclaré prêt uniquement parce que la page se lance.

Il faut :
- une conduite stable, agréable et différenciée ;
- des scooters détaillés et cohérents ;
- un quartier puis une ville réellement explorables ;
- des missions et récompenses complètes ;
- un garage, des achats et améliorations fonctionnels ;
- une carte et un GPS utiles ;
- un cycle de jeu clair et motivant ;
- commandes adaptées et remappables ;
- sauvegarde fiable ;
- qualité graphique cohérente ;
- performances mesurées ;
- tests automatiques réussis ;
- tests manuels documentés ;
- aucun bug bloquant connu ;
- roadmap claire pour le contenu restant.

# 30. Règles de travail pour toutes les futures mises à jour
1. Inspecter le code et l'état du dépôt avant modification.
2. Comprendre les dépendances et préserver ce qui fonctionne.
3. Faire une amélioration cohérente, pas un patch visuel isolé.
4. Ne pas inventer de test ou prétendre avoir testé visuellement sans l'avoir fait.
5. Ajouter ou mettre à jour des tests quand un système change.
6. Lancer les validations automatiques et lire les erreurs.
7. Corriger les erreurs avant de présenter la modification comme prête.
8. Séparer chaque grande fonctionnalité en étapes reviewables.
9. Mettre à jour README, changelog, version et cahier des charges.
10. Vérifier la compatibilité des commandes, HUD, garage, sauvegarde et mobile.
11. Ne pas fusionner / publier une mise à jour qui échoue aux contrôles critiques.
12. Utiliser des assets originaux ou correctement autorisés ; ProRiders est une référence de qualité et de gameplay, pas une source à copier.
13. Toujours privilégier la qualité, la cohérence, le plaisir de conduite et la stabilité plutôt que la quantité de fonctionnalités.
14. Chaque quartier et véhicule doit être inspecté visuellement pour repérer les défauts de placement, d'échelle, de texture et de collision.
15. Construire la ville et les systèmes par étapes mesurables : un petit secteur parfait vaut mieux qu'une immense carte vide et cassée.

# 31. Références publiques et limites de l'analyse
- Page officielle Roblox de ProRiders [BETA] par briz_developer : https://www.roblox.com/games/131297855122219/ProRiders
- Présentation publique : ville ouverte avec plage, centre-ville, collines et autoroute ; scooters inspirés de modèles réels ; tuning moteur, batterie, pneus, freins et paramètres ; courses, wheelies, police, revenus de jobs et livraisons ; téléphone, garage, carte, banque, messages, contacts ; couleurs, LED, stickers et serveurs jusqu'à 10 joueurs.
- Cette fiche publique ne permet pas de vérifier chaque détail de physique, chaque modèle 3D, chaque animation ou chaque interaction en jeu. Une comparaison visuelle et mécanique plus précise devra être faite en jouant réellement au titre, en observant les véhicules et en consignant les comportements, sans extraire ni recopier ses assets.
- Références techniques générales Three.js : optimisation par LOD, instancing, chunks, chargement progressif et gestion de ressources. Ces techniques sont à évaluer dans notre architecture, pas à appliquer aveuglément.

# 32. Résultat final recherché
E-Scooter World doit être un monde dans lequel le joueur peut :
- admirer et piloter des trottinettes détaillées ;
- sentir une vraie différence entre les véhicules ;
- rouler en cockpit ou avec une vue adaptée ;
- faire des figures de jeu maîtrisées et visuellement satisfaisantes ;
- parcourir une ville immense, cohérente et vivante ;
- découvrir des quartiers, secrets et événements ;
- faire des missions, courses et livraisons ;
- gagner de l'argent, progresser et débloquer du contenu ;
- personnaliser profondément ses scooters ;
- visiter un garage et un atelier de qualité ;
- interagir avec des PNJ et une circulation crédible ;
- plus tard conduire des voitures et motos, et partager le monde en multijoueur ;
- jouer longtemps sans se retrouver face à une ville vide, un menu inutile ou un système cassé.

**La règle ultime : une fonctionnalité n'est terminée que lorsqu'elle est belle, cohérente, agréable à utiliser, reliée à la progression, compatible avec les autres systèmes et testée.**
