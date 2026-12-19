# Cahier des charges complémentaire — E-Scooter World
## Extension de production, réalisme, monde vivant et critères d'acceptation
**Version complémentaire 0.6.2 — 19 décembre 2026**

Ce document complète le cahier des charges maître. Il transforme les ambitions en exigences vérifiables, en règles de conception et en critères d'acceptation. Il ne signifie pas que toutes les fonctionnalités décrites sont déjà présentes dans le jeu : chaque lot doit être implémenté, testé et validé séparément.

## 33. Principes de conception non négociables
1. La cohérence prime sur la taille brute de la carte.
2. Chaque interaction doit avoir un retour visuel, sonore ou textuel clair.
3. Chaque système doit fonctionner avec les autres : véhicule, garage, missions, sauvegarde, HUD et commandes.
4. Aucun faux bouton, panneau décoratif présenté comme interactif, marqueur sans destination ou récompense sans effet.
5. Les valeurs de gameplay doivent provenir d'une configuration centrale plutôt que de nombres dispersés dans le code.
6. Une amélioration doit être réversible et ne pas casser les anciennes sauvegardes.
7. Le joueur doit pouvoir comprendre ce qui se passe sans lire une documentation externe.
8. Le jeu doit rester jouable sans souris, sans son et avec une petite fenêtre.
9. Les effets visuels ne doivent pas masquer la route, les missions ou les contrôles.
10. Les promesses de version doivent distinguer clairement « terminé », « prototype », « prévu » et « bloqué ».

## 34. Architecture technique et organisation du code
- Séparer la simulation de conduite, les commandes, les véhicules, la caméra, l'interface, le monde, les missions, la progression, les sauvegardes et les effets.
- Maintenir une API claire entre modules : entrées normalisées, état véhicule, état joueur et événements de jeu.
- Éviter les dépendances circulaires et les variables globales modifiées depuis trop de fichiers.
- Centraliser les constantes de physique, les modèles de véhicules, les récompenses, les missions et les paramètres graphiques.
- Chaque module doit documenter son rôle, ses entrées, ses sorties et les erreurs possibles.
- Les mises à jour d'état doivent utiliser un delta time borné pour éviter les sauts après une perte de focus ou un ralentissement.
- Les événements de pause, reprise, changement de véhicule, ouverture du garage, fin de mission et chargement de sauvegarde doivent être explicites.
- Libérer les ressources Three.js : géométries, matériaux, textures, sons, listeners et objets temporaires quand ils ne sont plus utilisés.
- Ne pas créer un nouvel objet lourd à chaque frame ; réutiliser les objets et buffers.
- Garder une architecture modulaire qui permet d'ajouter plus tard voitures et motos sans réécrire tous les systèmes communs.

## 35. Simulation et sensation de conduite
### Objectifs
- Le véhicule doit donner une sensation de masse, d'inertie, de contact au sol et de réponse progressive.
- La direction ne doit pas être identique à faible vitesse et à vitesse élevée.
- Le freinage, l'accélération, le virage et la stabilité doivent être influencés par les caractéristiques du scooter.
- Le joueur doit pouvoir sentir les différences entre modèles, pneus, freins, moteur et batterie.

### Exigences
- Définir une courbe d'accélération par plage de vitesse plutôt qu'une accélération constante irréaliste.
- Gérer la vitesse maximale par mode, modèle et améliorations.
- Faire évoluer la réponse de direction selon la vitesse et l'adhérence.
- Limiter le glissement latéral et la rotation à des valeurs crédibles et contrôlables.
- Simuler un transfert de charge simplifié au freinage et à l'accélération.
- Faire varier la compression des suspensions selon les bosses, freinages, atterrissages et changements de charge.
- La roue avant et la roue arrière doivent rester visuellement en contact avec le sol hors saut ou wheelie.
- La vitesse affichée doit être cohérente entre HUD, compteur cockpit et GPS/records.
- Les collisions doivent ralentir, dévier ou arrêter le véhicule selon la situation, sans téléportation ni rebond incontrôlé.
- Le joueur doit retrouver une position stable après un choc ou une figure.
- La physique doit rester stable à 30, 60 et 120 FPS autant que possible.

### Contrôle qualité
- Mesurer la vitesse de pointe, le temps d'accélération, la distance de freinage et le rayon de virage de chaque scooter.
- Documenter les compromis de chaque véhicule : rapide, agile, stable, endurant ou puissant.
- Prévoir un mode d'entraînement pour tester chaque véhicule sans trafic ni missions.
- Ne pas utiliser des animations qui contredisent la vitesse ou la direction physique.

## 36. Wheelie, saut et figures
- Le wheelie doit être une mécanique de jeu accessible, progressive et lisible, pas un simple angle fixe.
- La prise d'angle, l'équilibre, la vitesse, l'accélération et la retombée doivent évoluer dans le temps.
- Une jauge ou un retour discret doit aider à comprendre l'équilibre sans saturer l'écran.
- L'entrée et la sortie de figure doivent être fluides ; éviter les rotations instantanées.
- La figure doit pouvoir échouer proprement et revenir à un état de conduite normal.
- Les sauts doivent intégrer impulsion, gravité, orientation et amortissement de réception.
- Les effets de score ne doivent pas se déclencher à chaque petite oscillation ; prévoir un seuil, une durée et un cooldown.
- Le joueur doit pouvoir désactiver les effets de caméra trop prononcés.
- Les figures doivent être validées uniquement dans le cadre du jeu et de ses contrôles, avec une conduite sûre et maîtrisée dans l'environnement virtuel.

## 37. Modèles de scooters, cockpit et pilote
### Scooter
- Silhouette identifiable, proportions crédibles et détails visibles de près.
- Roues rondes et alignées, garde-boue, deck, fourche, guidon, freins, éclairage, câbles et éléments de suspension cohérents.
- Matériaux différenciés : caoutchouc, métal, plastique, verre et surfaces peintes.
- Les pièces doivent être correctement orientées, attachées et sans pénétration majeure.
- Les textures ne doivent pas être étirées ou floues à courte distance.
- Les roues tournent selon la vitesse ; le guidon et la fourche suivent la direction.
- Le phare et le feu arrière changent selon l'état, le cycle jour/nuit et les réglages.

### Cockpit
- Le compteur affiche vitesse, batterie, mode et avertissements importants.
- Les valeurs du compteur doivent refléter la simulation, pas une animation indépendante.
- La caméra cockpit doit limiter le clipping, les mouvements excessifs et les changements soudains de position.
- Le joueur doit pouvoir régler le champ de vision, le tremblement et la sensibilité de caméra.
- Les commandes doivent rester accessibles même lorsque le cockpit occupe une grande partie de l'écran.

### Pilote
- La posture doit réagir au virage, freinage, accélération, wheelie, saut et réception.
- Les bras restent liés au guidon et les pieds au deck autant que possible.
- Le corps ne doit pas traverser le scooter, la route ou les éléments du décor.
- Les transitions de pose doivent être amorties et non instantanées.
- Le modèle peut être stylisé, mais sa pose doit rester lisible et crédible.

## 38. Construction d'une ville ouverte crédible
### Réseau routier
- Chaque route doit rejoindre une autre route, une place, un parking ou une zone de transition prévue.
- Les intersections doivent avoir des géométries propres, des marquages et des collisions cohérentes.
- Les trottoirs, bordures, passages piétons et entrées de bâtiments doivent respecter les hauteurs.
- Les rues ne doivent pas se terminer brutalement par un mur invisible.
- Les routes doivent être suffisamment larges pour les véhicules et le trafic définis.
- Prévoir des zones de retournement, des impasses clairement identifiées et des voies de circulation lisibles.

### Bâtiments et décor
- Tous les bâtiments ont une orientation, une base, un toit et des collisions cohérents.
- Éviter les murs flottants, fenêtres inversées, trous inexpliqués, toits à l'envers, objets enfoncés et façades sans épaisseur.
- Les entrées accessibles doivent être visibles et fonctionner ; les entrées décoratives ne doivent pas ressembler à des portes interactives.
- Les bâtiments ont une échelle cohérente par rapport au scooter, au pilote et aux rues.
- Les éléments répétés doivent être variés par matériaux, couleurs, formes et détails.
- Les décorations ne doivent pas obstruer les routes, les missions ou la visibilité.
- Chaque quartier doit posséder un repère visuel distinct et une transition naturelle vers les quartiers voisins.

### Zones à développer par priorité
1. Centre-ville : commerces, grande place, garage central, routes animées.
2. Quartier résidentiel : maisons, petites rues, parc, circulation modérée.
3. Front de mer : promenade, plage, quai, routes côtières et points de vue.
4. Zone industrielle : entrepôts, grands axes, dépôts et missions logistiques.
5. Collines et campagne : routes sinueuses, belvédères, petites localités et défis de conduite.
6. Zone sportive : circuit fermé, entraînement, chronos et figures.
7. Périphérie : raccords de routes, stationnements, stations de recharge et accès futurs.

## 39. Trafic et PNJ
- Le trafic doit suivre des routes et trajectoires définies, avec vitesses et distances adaptées.
- Les véhicules doivent ralentir ou s'arrêter face à un obstacle au lieu de traverser le joueur.
- Les changements de voie doivent être rares, prévisibles et signalés par une animation.
- Éviter les embouteillages artificiels dus à des véhicules bloqués les uns contre les autres.
- Les véhicules inactifs doivent être simplifiés ou retirés à distance.
- Les PNJ piétons suivent des chemins cohérents et ne traversent pas aléatoirement les murs.
- Les PNJ ne doivent pas apparaître directement devant le joueur à courte distance.
- Les zones piétonnes doivent rester distinguées des voies rapides.
- Le joueur doit pouvoir comprendre le comportement du trafic par ses mouvements, pas par des règles invisibles.
- Les véhicules d'urgence et la police fictive doivent respecter les règles du jeu, avec avertissements compréhensibles et interactions non frustrantes.

## 40. Missions, objectifs et narration environnementale
### Structure d'une mission
Chaque mission comporte :
- un titre court et une description ;
- un point de départ clair ;
- un objectif mesurable ;
- une destination ou zone cible ;
- des conditions d'échec compréhensibles ;
- une récompense affichée avant acceptation ;
- un suivi HUD et carte ;
- une confirmation de réussite ;
- un résumé et une option rejouer/continuer.

### Familles de missions
- Livraison chronométrée avec itinéraire choisi.
- Course contre un fantôme ou des adversaires IA.
- Parcours de checkpoints.
- Exploration et photographie de lieux.
- Collecte d'objets dans un secteur.
- Défi de maîtrise de conduite.
- Service de dépannage ou recharge.
- Mission de découverte de quartier.
- Épreuve de garage : tester une pièce ou un réglage.
- Série de missions avec histoire et personnages récurrents.

### Équilibrage
- Les récompenses augmentent avec difficulté, durée et niveau requis.
- Les objectifs doivent être réalisables sans connaître des raccourcis secrets.
- Les missions échouées peuvent être relancées sans perte excessive.
- Les missions doivent éviter les objectifs impossibles en raison du trafic ou d'un bug de spawn.
- L'abandon doit remettre le HUD, la carte, le GPS et les états de mission à zéro.
- Le joueur peut progresser en explorant et conduisant, pas seulement en répétant une seule activité.

## 41. Garage, atelier et économie
- Le garage doit présenter clairement le scooter sélectionné et ses statistiques.
- Les statistiques affichées avant et après amélioration doivent être comparables.
- Chaque achat indique le prix, le gain, les éventuels compromis et l'état équipé.
- Empêcher l'achat si le solde est insuffisant, avec message utile.
- Éviter les doubles achats provoqués par un double clic ou un lag.
- Les pièces doivent être sauvegardées et restaurées correctement.
- Les améliorations moteur, batterie, pneus et freins doivent avoir des effets mesurables.
- Les upgrades ne doivent pas rendre un modèle de base totalement inutile.
- Les couleurs, stickers, LED et accessoires sont cosmétiques et ne doivent pas modifier la physique sauf indication explicite.
- L'économie doit être équilibrée : les premières récompenses permettent de découvrir la progression, les achats majeurs demandent un objectif raisonnable.
- Les monnaies, XP, niveaux, records et badges doivent être cohérents et non négatifs.
- Les prix et récompenses doivent être centralisés dans une configuration.

## 42. Batterie, recharge et modes de vitesse
- La batterie se consomme en fonction du temps, de l'accélération, de la vitesse, du mode et du modèle.
- L'affichage ne doit pas tomber à zéro avant que le véhicule soit réellement limité.
- À batterie basse, afficher un avertissement et un comportement progressif.
- Les stations de recharge doivent être repérables sur la carte et dans le monde.
- La recharge doit afficher la progression, permettre l'annulation et empêcher les interactions en double.
- Le joueur doit être guidé vers une station sans perdre sa mission en cours sauf règle explicite.
- ECO, NORMAL et SPORT doivent avoir des compromis faciles à comprendre.
- Le boost doit avoir un coût clair, un état actif visible et un retour à la normale stable.
- Les modes doivent respecter les upgrades et les limites du modèle.

## 43. Interface et ergonomie exhaustive
### HUD de conduite
- Vitesse, mode, batterie, mission, direction GPS et actions principales.
- Ne pas afficher tous les éléments en permanence si cela masque la route.
- Les notifications disparaissent après un délai raisonnable et peuvent être consultées dans un journal.
- Les indicateurs d'alerte utilisent icône, texte ou forme en plus de la couleur.

### Menus
- Chaque panneau a un titre, une action principale, une fermeture évidente et un état de focus.
- X, Escape, retour mobile et bouton retour doivent fermer ou revenir à l'étape précédente de façon cohérente.
- L'ouverture d'un menu pendant la conduite doit mettre le jeu en pause ou expliquer clairement si la conduite continue.
- La fermeture doit restaurer le bon état : vitesse, caméra, input, HUD et focus.
- Aucun overlay invisible ne doit bloquer les boutons.
- Les panneaux ne doivent pas s'empiler sans contrôle.
- Le menu settings ne doit pas perdre les changements déjà appliqués si le joueur le ferme.

### Accessibilité
- Taille des textes réglable.
- Contraste suffisant.
- Sensibilité et inversion des axes configurables.
- Réduction des effets de caméra, flashs, vibration et motion blur.
- Indicateurs non dépendants uniquement de la couleur.
- Navigation clavier et manette pour les menus essentiels.
- Tutoriel et descriptions réactivables.

## 44. Commandes PC, tactile et manette
- Afficher les contrôles actifs selon l'appareil détecté.
- Permettre le remappage et vérifier les conflits.
- Une touche peut être restaurée par défaut individuellement ou globalement.
- Les changements sont persistés et affichés dans les aides.
- Le joueur peut annuler une capture de touche.
- Les contrôles tactiles doivent être assez grands, espacés et adaptés aux différentes orientations d'écran.
- Le joystick tactile doit avoir une zone morte configurable et ne pas capturer les gestes de caméra.
- La manette doit gérer sticks, gâchettes, boutons de menu et retour arrière.
- Débrancher/rebrancher une manette ne doit pas bloquer le jeu.
- Si un périphérique est absent, l'interface bascule vers une méthode de contrôle disponible.
- Les entrées doivent être normalisées pour que physique et gameplay ne dépendent pas du type de périphérique.

## 45. Carte, minimap et GPS
- La carte représente les routes, quartiers, garages, missions, recharge et points importants.
- Le marqueur du joueur correspond réellement à sa position et orientation.
- Le GPS calcule une route possible plutôt qu'une simple ligne qui traverse les bâtiments.
- Les changements de quartier mettent à jour le nom de secteur et les objectifs.
- Les destinations peuvent être choisies, annulées et remplacées.
- Le GPS ne doit pas clignoter ni changer d'objectif sans action du joueur.
- La minimap doit être lisible, configurable et ne pas prendre trop de place sur mobile.
- Les marqueurs doivent différencier missions actives, disponibles, terminées, garages et recharge.

## 46. Audio, ambiance et retour sensoriel
- Sons de moteur différenciés par modèle, vitesse et charge.
- Son de freinage, pneus, suspension, impacts, recharge, UI, mission et garage.
- Ambiance urbaine, parc, plage et industrie différente par quartier.
- Audio spatial simple : volume et direction selon distance.
- Réglages séparés pour moteur, ambiance, UI et musique.
- Aucun son ne doit être répétitif ou agressif ; limiter les boucles et variations abruptes.
- Les sons doivent être optionnels et le gameplay compréhensible sans eux.
- Les effets de vibration ou camera shake doivent être réglables.

## 47. Jour, nuit, météo et surfaces
- Cycle temporel réglable et transitions progressives.
- Éclairage, ciel, ombres et ambiance évoluent ensemble.
- Les phares et feux arrière deviennent utiles la nuit.
- La pluie doit être lisible sans couvrir l'écran.
- Les surfaces peuvent modifier l'adhérence de manière légère, testée et prévisible.
- Les flaques et reflets ne doivent pas coûter trop cher sur mobile.
- Les conditions météo doivent avoir une valeur de gameplay ou d'ambiance, pas être uniquement un effet décoratif.
- Le joueur peut désactiver certains effets graphiques.
- La météo ne doit pas rendre une mission impossible sans prévenir.

## 48. Sauvegardes, sécurité et robustesse
- Sauvegarder profil, scooter sélectionné, argent, XP, niveau, garage, upgrades, commandes, paramètres et records.
- Ajouter un numéro de version de sauvegarde et une migration testée.
- Valider les données chargées : types, valeurs bornées, identifiants de véhicules et missions.
- Une sauvegarde corrompue ne doit pas empêcher le jeu de démarrer ; proposer une récupération ou un profil par défaut.
- Éviter les pertes lors d'une fermeture pendant une transaction.
- Ne jamais faire confiance aux valeurs de récompense provenant uniquement de l'interface.
- Prévoir un journal d'erreurs utile mais ne pas exposer de secrets.
- Les erreurs d'assets doivent être signalées et remplacées par un fallback cohérent.
- Les fonctions critiques doivent fonctionner hors connexion si l'architecture du jeu le permet.

## 49. Performance et qualité graphique
### Objectifs à mesurer
- Temps de démarrage et temps de retour au jeu.
- FPS moyen et stabilité en ville dense.
- Nombre de draw calls, triangles, textures et objets actifs.
- Mémoire consommée et croissance au fil d'une session.
- Temps de chargement des quartiers.
- Impact des ombres, lumières, trafic, effets et minimap.

### Niveaux graphiques
- Faible : réduire ombres, trafic distant, effets et résolution de textures.
- Moyen : équilibre qualité/performance.
- Élevé : détails, ombres et effets avancés.
- Ultra : uniquement si l'appareil le supporte sans dégrader les contrôles.
- Les réglages doivent réellement modifier la scène et persister.
- Prévoir LOD, instancing, culling, textures réutilisées et chargement progressif.
- Ne pas supprimer les collisions essentielles avec les détails visuels.
- Les objets lointains peuvent être simplifiés, mais les repères routiers et missions restent visibles.

## 50. Gestion des états et prévention des bugs
Les états à vérifier explicitement :
- menu principal ;
- chargement ;
- conduite ;
- pause ;
- garage ;
- atelier ;
- mission active ;
- mission terminée ;
- mission abandonnée ;
- recharge ;
- changement de scooter ;
- réglages ouverts depuis le menu ;
- réglages ouverts pendant la conduite ;
- écran de tutoriel ;
- sauvegarde/chargement ;
- fenêtre perd le focus ;
- appareil mobile change d'orientation ;
- manette déconnectée.

Pour chaque transition :
- arrêter les contrôles qui ne doivent plus agir ;
- restaurer ceux qui doivent agir ;
- cacher ou montrer le HUD approprié ;
- remettre la caméra dans le bon état ;
- nettoyer les timers et listeners ;
- éviter les doubles événements ;
- conserver la progression légitime ;
- fournir un moyen de revenir à un état jouable.

## 51. Plan de tests automatisés
- Tests unitaires de physique : limites, stabilité, dt extrême, freinage, virage, suspension.
- Tests de gameplay : récompense, niveau, batterie, achat, upgrade, mission et abandon.
- Tests de sauvegarde : données normales, données anciennes, champs absents, valeurs invalides.
- Tests de configuration : modèles et upgrades référencés, commandes uniques, récompenses valides.
- Tests d'interface : IDs, éléments requis, boutons associés à une action, fermeture de panneaux, absence de contrôle bloqué.
- Tests de parcours : menu → conduite → garage → sortie → mission → récompense → sauvegarde.
- Tests de non-régression à chaque modification.
- Les tests doivent être reproductibles, indépendants du hasard ou utiliser une graine fixe.
- Toute correction d'un bug doit ajouter un test qui échoue avant correction et réussit après.

## 52. Plan de tests manuels visuels
À vérifier sur navigateur réel, car les tests automatiques ne prouvent pas le rendu :
- première ouverture et chargement ;
- écran principal et lisibilité des boutons ;
- ville en vue troisième personne ;
- cockpit, compteur et transitions de caméra ;
- conduite à vitesse lente et élevée ;
- suspension sur bosses et freinage ;
- wheelie, saut et retombée ;
- chaque menu et fermeture par X/Escape/retour ;
- garage, changement de scooter et achat ;
- mission, GPS et récompense ;
- station de recharge ;
- carte et minimap ;
- cycle jour/nuit et phares ;
- trafic et collisions ;
- mobile portrait/paysage ;
- petite résolution et zoom navigateur ;
- manette ;
- session longue et retour au menu.

## 53. Définition de chaque niveau de finition
- **Prototype** : fonctionne dans une situation simple, visuels provisoires, limites connues.
- **Intégré** : relié aux systèmes du jeu, paramètres et sauvegarde compatibles.
- **Testé automatiquement** : tests pertinents passés et résultats consultables.
- **Testé visuellement** : observé sur navigateur/appareil réel, captures ou notes de contrôle.
- **Poli** : ergonomie, animation, audio, performance et défauts visuels traités.
- **Terminé** : critères d'acceptation documentés, pas de bug bloquant connu, tests à jour.

## 54. Modèle de fiche de fonctionnalité
Pour chaque ajout, renseigner :
- Nom de fonctionnalité et version.
- Objectif joueur.
- État actuel et état cible.
- Dépendances.
- Comportement normal.
- Cas limites et erreurs.
- UI et retours.
- Contrôles concernés.
- Sauvegarde et compatibilité.
- Impact performance.
- Tests automatiques.
- Tests manuels.
- Critères d'acceptation.
- Limites connues.
- Statut : prévu / en cours / prototype / testé / terminé.

## 55. Priorités de production complémentaires
### P0 — stabilité immédiate
- corriger tous les bugs d'interface et de transition ;
- vérifier le démarrage, pause, reprise et retour au menu ;
- tests automatiques fiables ;
- commandes et caméra stables ;
- sauvegarde sans perte.

### P1 — conduite satisfaisante
- finaliser dynamique, suspension et posture ;
- calibrer les scooters et modes ;
- cockpit et compteur synchronisés ;
- wheelie et saut fluides ;
- collisions et récupération.

### P2 — premier quartier de qualité
- vérifier visuellement chaque route et bâtiment ;
- ajouter trafic et PNJ à faible densité ;
- améliorer éclairage, matériaux et signalisation ;
- missions et GPS dans un secteur compact ;
- garage, recharge et progression cohérents.

### P3 — contenu et variété
- quartiers connectés ;
- nouvelles missions, événements et collectibles ;
- scooter distincts et tuning ;
- jour/nuit, météo et audio ;
- secrets et exploration.

### P4 — optimisation et extension
- LOD, chunks et streaming ;
- profil mobile ;
- voitures et motos comme modules futurs ;
- multijoueur seulement après architecture et tests dédiés.

## 56. Conditions de livraison d'une mise à jour
Une mise à jour ne peut être présentée comme prête que si :
- le changement est décrit dans le changelog ;
- le cahier des charges est actualisé ;
- le code ne comporte pas de régression connue ;
- les tests concernés passent ;
- la CI est vérifiée ;
- les limitations sont annoncées ;
- les contrôles visuels à faire sont listés si non exécutés ;
- le site publié est distingué de la branche de développement ;
- les PR et commits sont indiqués ;
- aucune fonctionnalité non implémentée n'est présentée comme existante.

## 57. Vision finale élargie
E-Scooter World doit devenir une expérience de conduite/exploration avec :
- une sensation de pilotage maîtrisée et personnalisable ;
- des scooters reconnaissables, détaillés et modifiables ;
- une ville vaste mais pensée comme un réseau de lieux cohérents ;
- des quartiers avec leur propre identité, trafic, ambiance et activités ;
- une progression qui récompense la conduite, la découverte et les missions ;
- une interface claire et cohérente sur PC, mobile et manette ;
- une base technique stable permettant d'ajouter du contenu sans casser l'existant ;
- une qualité visuelle et de gameplay homogène ;
- un état de production transparent, testé et documenté.

**La qualité ne se mesure pas au nombre de lignes ou de fonctionnalités annoncées : elle se mesure à ce que le joueur peut réellement utiliser, comprendre, apprécier et retrouver sans bug.**


# Extension avancée — sections 58 à 80

## 58. Déplacements ambiants des piétons
- Les PNJ d'ambiance suivent des itinéraires bornés sur les trottoirs, avec demi-tours propres aux extrémités.
- Leur vitesse reste lente, leur animation suit leur déplacement et leur position ne traverse pas les façades.
- Le comportement doit être déterministe et testable, sans calcul lourd à chaque frame.
- Les PNJ s'arrêtent en pause et ne doivent pas bloquer les missions ou le joueur.
- Les traversées de chaussée et les interactions complexes seront ajoutées comme systèmes dédiés, avec règles et tests distincts.

## 59. Réseau de navigation des PNJ et véhicules
- Définir un graphe de nœuds et de segments validés, avec largeur, sens, type de surface et connexions.
- Chaque chemin doit avoir une destination, des règles de priorité et des points de récupération.
- Interdire les liens qui coupent les bâtiments, les trottoirs ou les zones fermées.
- Prévoir un outil de visualisation des chemins en mode développeur.
- Vérifier les boucles, segments isolés et points de navigation inaccessibles avant publication.

## 60. Système de collision multi-couches
- Séparer collisions du scooter, du pilote, des PNJ, des véhicules, des bâtiments et des objets décoratifs.
- Utiliser des formes simplifiées pour les collisions, sans dépendre de la géométrie détaillée du rendu.
- Éviter les vibrations, l'enfoncement dans le sol et les rebonds explosifs.
- Prévoir un état de récupération quand le véhicule reste coincé.
- Réinitialiser les contacts temporaires au changement de mode ou au rechargement.

## 61. Gestion des surfaces et adhérence
- Chaque surface possède une configuration : grip, rugosité sonore, rebond et drainage fictif.
- Les transitions entre surfaces doivent être progressives.
- Les textures visuelles et paramètres de simulation doivent partager le même identifiant de surface.
- Tester les routes, pavés, béton, herbe, bordures et zones humides.
- Aucun effet d'adhérence ne doit être appliqué si le joueur se trouve encore sur une surface non identifiée.

## 62. Sauts et réception
- Le saut doit avoir une impulsion, une durée et une limite de hauteur définies.
- Le véhicule doit conserver une orientation stable en l'air.
- La réception doit appliquer une compression de suspension progressive.
- Une réception ratée peut ralentir ou déséquilibrer le scooter, sans punition arbitraire.
- Le jeu doit distinguer roues au sol, saut, réception et récupération.
- Les collisions avec les bords de saut doivent être testées.

## 63. Wheelie et figures
- Les figures sont des mécaniques de jeu optionnelles, avec limites et feedback clair.
- L'équilibre doit dépendre du mouvement, de la vitesse, de la posture et du contrôle.
- La progression de charge doit être bornée et se réinitialiser sans erreur.
- Les récompenses de figure ne peuvent être attribuées qu'une fois par événement validé.
- Le système doit rester arcade et ne pas prétendre reproduire des instructions de conduite réelle.

## 64. Gestion des chocs et dommages fictifs
- Les collisions peuvent produire une perte de vitesse, une animation, un son et une petite pénalité de mission.
- Les dommages sont visuels ou de gameplay léger, jamais un système de réparation obligatoire qui bloque la progression.
- La force du choc doit être bornée et dépendre d'une vitesse relative simplifiée.
- Les objets de décor doivent réagir de manière cohérente : barrières légères, mobilier fixe, bâtiments solides.
- Les effets de collision doivent pouvoir être réduits dans les options.

## 65. Réseau de services urbains
- Les bornes de recharge, ateliers, garages, magasins et points de mission sont enregistrés dans un catalogue commun.
- Chaque service possède une position, une icône, une interaction, une disponibilité et une description.
- Les marqueurs HUD et GPS sont générés depuis les données du service, jamais écrits séparément à la main.
- Les interactions vérifient la distance, la vitesse, le mode de jeu et l'état de mission.
- Ajouter un service doit nécessiter une configuration et un asset cohérents, pas des duplications de code.

## 66. Navigation GPS et itinéraires
- Distinguer une simple flèche vers la cible d'un véritable calcul d'itinéraire.
- Le GPS avancé doit utiliser le graphe routier et fournir une route praticable.
- Les détours, routes fermées et destinations inaccessibles doivent être gérés.
- Le marqueur de destination doit rester visible et s'actualiser après changement de mission.
- Une mission annulée ou terminée doit supprimer son itinéraire immédiatement.

## 67. Carte et exploration
- La carte doit afficher les quartiers, routes, services, missions, collectibles et destinations découvertes.
- Les icônes doivent être filtrables et lisibles.
- La position du joueur et l'orientation de la caméra doivent être cohérentes avec le monde.
- La carte doit éviter de masquer les commandes de jeu sur mobile.
- Les zones non découvertes peuvent être révélées progressivement, sans bloquer la navigation essentielle.

## 68. Progression de long terme
- Définir des paliers de niveau, récompenses et objectifs sur plusieurs sessions.
- Les nouveaux quartiers et véhicules doivent être débloqués par gameplay, pas par attente artificielle.
- Prévoir des objectifs secondaires pour les joueurs ayant terminé les missions principales.
- Éviter les récompenses qui deviennent inutiles ou les coûts impossibles à atteindre.
- Les records et accomplissements doivent être persistants et vérifiables.

## 69. Contenu de fin de jeu
- Défis de maîtrise, séries de missions, courses fictives et collection complète.
- Missions à plusieurs objectifs et parcours avec variantes.
- Récompenses cosmétiques uniques et scooters de prestige équilibrés.
- Contenu rejouable sans récompenses infinies exploitables.
- Une fin de progression doit ouvrir des objectifs supplémentaires plutôt que laisser un monde vide.

## 70. Défis quotidiens et hebdomadaires
- Les défis peuvent être générés depuis des modèles validés et une configuration.
- Les objectifs doivent être réalisables dans la version actuelle du monde.
- Les récompenses et réinitialisations doivent utiliser une horloge fiable si un backend est présent.
- En mode local, ne pas simuler une synchronisation serveur ou une compétition mondiale.
- Toujours afficher le temps restant et les conditions du défi.

## 71. Gestion des véhicules non joueurs
- Les véhicules d'ambiance utilisent des profils distincts : vitesse, accélération, gabarit et comportement.
- Leur apparence doit correspondre à leur collision et à leur trajectoire.
- Le nombre d'agents actifs est limité selon la distance et les performances.
- Un véhicule bloqué doit se remettre en route ou être retiré proprement.
- Les véhicules ne doivent pas apparaître directement devant le joueur à courte distance.

## 72. Futurs véhicules conduisibles
- Les voitures et motos ne seront ajoutées qu'après stabilisation du scooter.
- Elles partageront les commandes, la caméra, le garage, la sauvegarde et les missions via des interfaces communes.
- Chaque type aura sa physique, ses dimensions, ses collisions et ses animations.
- Le changement de véhicule doit nettoyer les états et conserver les réglages compatibles.
- Les véhicules conduisibles devront être réellement jouables et non des modèles posés dans le monde.

## 73. Police et règles fictives de circulation
- Les systèmes de police éventuels sont des mécaniques de jeu clairement fictives.
- Les infractions, poursuites, alertes et pénalités doivent être expliquées au joueur.
- Les agents ne doivent pas se téléporter ou poursuivre à travers les murs.
- Les poursuites doivent avoir des conditions de départ, d'arrêt et de récupération.
- Elles ne doivent pas être nécessaires pour progresser dans les missions principales.

## 74. Système de réputation
- La réputation peut varier selon les missions, défis et événements.
- Elle doit ouvrir des activités, cosmétiques ou services, sans punir durablement le joueur.
- Les seuils doivent être visibles et les changements expliqués.
- La réputation doit être sauvegardée et versionnée.
- Aucun événement ne doit modifier la réputation de manière invisible.

## 75. Événements de quartier
- Chaque quartier possède des événements et ambiances propres.
- Les événements peuvent dépendre de l'heure, de la météo ou de la progression.
- Leur activation doit être déterministe dans les tests.
- Les événements doivent être désactivables pour les tests de performance.
- Les objectifs, récompenses et lieux d'apparition doivent être documentés.

## 76. Système de tutoriel progressif
- Présenter les commandes au moment où elles deviennent utiles.
- Permettre de relire les explications dans un menu d'aide.
- Ne pas interrompre le joueur avec des fenêtres répétées.
- Le tutoriel doit s'adapter à clavier, tactile et manette.
- Chaque étape doit être validée par une action réelle du joueur.

## 77. Aide contextuelle et accessibilité
- Afficher les commandes actuelles selon le périphérique détecté.
- Proposer une aide pour les menus, la conduite, la recharge, les missions et le garage.
- Autoriser le remappage et la remise à zéro.
- Réduire les effets de caméra, flashs, bruit et particules.
- Ne jamais coder une action importante uniquement par une couleur.

## 78. Système de replay et photographie
- Le mode photo doit permettre une caméra libre sans perturber la simulation.
- Les captures doivent masquer ou afficher HUD et marqueurs au choix.
- Les replays, s'ils sont ajoutés, enregistrent des données de mouvement plutôt que des vidéos lourdes.
- Les replays doivent être limités, versionnés et compatibles avec les changements de physique.
- Un replay incompatible doit afficher un message plutôt que planter.

## 79. Critères d'acceptation d'une fonctionnalité
- Décrire le besoin et les scénarios d'utilisation.
- Définir les états valides et les états impossibles.
- Écrire des tests unitaires ou de régression adaptés.
- Vérifier l'intégration avec sauvegarde, HUD et commandes.
- Tester les entrées clavier, tactile et manette si concernées.
- Vérifier les erreurs, le retour arrière et les performances.
- Documenter les limites et les fonctionnalités futures.

## 80. Définition d'une version candidate
- Tous les tests automatisés obligatoires doivent réussir.
- Les bugs bloquants et majeurs doivent être corrigés ou clairement documentés.
- Le parcours principal doit être jouable du lancement à la sauvegarde.
- Le menu, garage, missions, pause et reprise doivent être testés.
- Les contrôles clavier et tactile doivent être vérifiés ; la manette est validée si elle est annoncée comme supportée.
- Les performances doivent être mesurées sur au moins une configuration de référence et une configuration plus modeste.
- La version candidate doit être identifiée par un tag et un changelog.
- La publication doit être distincte du travail en branche de développement.

## 81. Ordre de réalisation du complément
1. Stabiliser les fondations et les tests existants.
2. Faire vivre les PNJ sur des itinéraires de trottoir simples.
3. Formaliser les surfaces et collisions.
4. Fiabiliser le réseau de services et la navigation.
5. Enrichir les missions et la progression.
6. Ajouter les systèmes de circulation après validation des performances.
7. Agrandir la ville quartier par quartier avec contrôle de cohérence.
8. Ajouter les véhicules supplémentaires uniquement après validation du scooter.
9. Ajouter les événements avancés et le contenu de fin de jeu.
10. Préparer une version candidate, puis effectuer une QA complète.

## 82. Règle de transparence sur l'état du projet
Chaque élément de roadmap doit porter un état explicite :
- **Implémenté** : le code et l'interaction existent.
- **Testé** : les tests automatisés ou manuels pertinents ont été exécutés et réussis.
- **Validé visuellement** : le comportement a été observé dans le navigateur ou le runtime cible.
- **Prototype** : une version limitée existe, avec limites connues.
- **Planifié** : aucune implémentation complète n'est encore disponible.
- **Bloqué** : dépendance, bug ou décision empêche la progression.

Une fonctionnalité ne peut pas passer à « terminé » uniquement parce qu'un commit ou un document a été créé.


## 83. Itinéraires piétons d'ambiance : première implémentation
- Les piétons actuellement présents dans les zones de trottoir disposent d'un agent de promenade simple et déterministe.
- Chaque agent possède une position, une vitesse, une direction et deux bornes de déplacement.
- Les agents se déplacent sans quitter leur segment de promenade et changent de direction aux extrémités.
- Le déplacement est borné par un delta temporel afin de limiter les sauts après ralentissement.
- Les agents restent immobiles si leur état est en pause et ne doivent pas faire avancer leur route pendant une pause du jeu.
- Cette première étape ne prétend pas gérer les traversées, les destinations complexes, les interactions sociales ou l'évitement de trafic : ces fonctions restent à développer et tester séparément.

## 84. État de validation du lot piétons
- Module indépendant : implémenté.
- Mouvement des PNJ présents : intégré au rendu du monde.
- Tests unitaires de bornes, demi-tour, pause et delta : ajoutés.
- CI : à vérifier sur la dernière tête de branche.
- Vérification visuelle navigateur : à effectuer.
- Collision scooter/piéton : non incluse dans cette première étape.
- Apparition dynamique de foule et navigation multi-nœuds : planifiées, non implémentées.


## 85. Collision simple avec les piétons mobiles
- Le scooter détecte les piétons d'ambiance présents dans le monde et utilise une distance de collision simplifiée.
- En cas de contact, le véhicule est repoussé hors du volume du PNJ et perd une partie de sa vitesse pour éviter les traversées et les rebonds violents.
- Le feedback de collision est temporisé pour ne pas saturer l'écran de messages.
- Cette collision reste une première approximation : animation de réaction, évitement autonome, foule dense et règles de traversée ne sont pas encore implémentés.
- Le comportement doit être vérifié en jeu pour s'assurer qu'il ne crée pas de blocage injuste dans les zones étroites.


## 86. Catalogue centralisé des surfaces — premier lot
- La route, le trottoir et le terrain hors route utilisent désormais un catalogue de profils communs.
- Chaque profil définit un identifiant, une adhérence de jeu, une résistance au roulement, une rugosité indicative et une famille sonore.
- La détection de surface est centralisée et utilisée par la physique au lieu de valeurs dispersées dans le contrôleur principal.
- Une humidité de jeu peut réduire l'adhérence de façon bornée ; aucune valeur ne peut rendre le véhicule incontrôlable par un simple paramètre invalide.
- Les surfaces visuelles et audio doivent être raccordées progressivement à ce catalogue.
- Cette première étape ne simule pas encore une vraie eau, des flaques, la température des pneus ou une météo physiquement détaillée.

## 87. Tests de surface et cohérence visuelle
- Vérifier les coordonnées représentatives de route, trottoir et terrain.
- Vérifier les valeurs extrêmes et les profils inconnus.
- Vérifier qu'une humidité accrue réduit l'adhérence sans dépasser les limites.
- Vérifier que les surfaces visuelles correspondent au profil physique réel.
- Toute extension de route ou de quartier doit mettre à jour le catalogue de détection et ses tests.


## 88. GPS d'itinéraire sur le réseau de rues — première version
- Le GPS de minimap peut afficher une suite de points routiers entre le joueur et la cible plutôt qu'une simple ligne à vol d'oiseau.
- Le planificateur utilise un graphe simplifié des axes dessinés dans la carte, avec coût de distance et reconstruction du chemin.
- La distance affichée correspond à la longueur estimée du tracé et non à la seule distance directe.
- Le graphe doit être maintenu en cohérence avec la géométrie des routes : toute extension de quartier doit mettre à jour les nœuds, connexions et tests.
- Les routes fermées, les chemins piétons, les obstacles dynamiques et les restrictions de mission ne sont pas encore pris en compte.
- Cette première version est un itinéraire de minimap estimé, pas un GPS de navigation complet avec recalcul en temps réel.

## 89. Pause et simulation ambiante
- La pause doit figer la simulation des véhicules, PNJ, missions temporisées, événements et animations de gameplay.
- Les éléments purement décoratifs peuvent rester animés dans les menus si cela est intentionnel et documenté.
- Le delta de simulation doit être nul pendant la pause.
- À la reprise, aucun PNJ, véhicule ou timer ne doit sauter de plusieurs secondes.
- Le test de pause doit vérifier les positions et timers avant et après l'ouverture du panneau.


## 90. Carte des routes comme source de vérité
- Le graphe GPS doit correspondre aux axes réellement présents dans la scène et dans la minimap.
- Les rues transversales et les avenues longitudinales doivent être définies par des données communes ou des coordonnées documentées.
- Ne pas créer de connexion GPS à travers un bâtiment, une place fermée ou un secteur sans route.
- Les points isolés doivent être détectés par un test de connectivité.
- Toute modification du réseau routier doit déclencher les tests du planificateur et une vérification visuelle de minimap.

## 91. Recalcul de navigation
- Recalculer l'itinéraire quand la destination change, quand la mission est annulée ou quand le joueur s'éloigne du chemin de manière significative.
- Éviter de recalculer le graphe complet à chaque frame.
- Prévoir un cooldown ou une mise à jour par événement.
- Afficher un message clair si une cible n'est pas reliée au réseau routier.
- Garder un fallback visuel honnête, sans annoncer un itinéraire routier si aucun chemin n'a été calculé.

## 92. Feedback d'interaction et de mission
- Chaque interaction possède un état : disponible, trop loin, en cours, réussie, échouée ou verrouillée.
- L'état doit être visible par un texte ou un indicateur accessible.
- Les boutons désactivés doivent expliquer brièvement pourquoi.
- Les objectifs terminés doivent être retirés ou marqués comme terminés sans délai confus.
- Les récompenses doivent afficher une confirmation et actualiser les valeurs de profil.

## 93. Gestion des états du jeu
- Définir les états menu, garage, conduite, pause, mission, recharge et transition.
- Les transitions doivent avoir une fonction dédiée et remettre à zéro les entrées temporaires.
- Interdire la conduite quand un écran modal bloque le jeu.
- Interdire le double lancement d'une mission ou d'une recharge.
- Au changement de véhicule, réinitialiser les paramètres spécifiques qui ne sont pas compatibles.
- Un retour au menu doit nettoyer les marqueurs, timers et interactions en cours.

## 94. Contrôle qualité du HUD
- Vérifier le HUD à 16:9, 16:10, 4:3 et sur écran mobile vertical.
- Aucun élément ne doit sortir du viewport ou recouvrir un bouton essentiel.
- Les informations critiques doivent rester visibles en conduite.
- Les éléments secondaires peuvent être masqués ou regroupés.
- Le HUD doit refléter l'état réel du gameplay et se mettre à jour à chaque changement important.
- Les unités et nombres doivent être cohérents entre les panneaux, le cockpit et la sauvegarde.

## 95. Contrôle qualité de la ville
- Parcourir chaque axe principal et chaque intersection en conduite.
- Vérifier les collisions des bâtiments, bordures, lampadaires et décorations.
- Vérifier les raccords de route, l'alignement des trottoirs et les pentes.
- Vérifier la lisibilité de jour, de nuit et sous la pluie.
- Vérifier que les points de mission, collectibles et bornes ne sont pas placés dans des volumes inaccessibles.
- Garder une liste de zones validées et de zones encore en prototype.

## 96. Contrôle qualité des scooters
- Examiner chaque modèle à courte et longue distance.
- Vérifier roues, direction, freins, lumières, cockpit, matériaux et proportions.
- Vérifier la posture du pilote dans les virages, freinages, sauts et figures.
- Vérifier les différences de comportement entre modèles.
- Vérifier le garage, le changement de couleur, les pièces et les sauvegardes.
- Toute pièce achetée doit apparaître réellement ou modifier une caractéristique documentée.

## 97. Gestion des erreurs et journal de diagnostic
- Les erreurs critiques doivent être capturées et identifiées par module.
- Le journal doit contenir la version, l'état de jeu et le système concerné sans données personnelles inutiles.
- Les erreurs récupérables doivent afficher un message utile.
- Les erreurs de sauvegarde doivent préserver la dernière donnée valide.
- Le jeu doit proposer un retour au menu ou une réinitialisation sûre si une session est bloquée.
- Les diagnostics détaillés restent cachés au joueur normal.

## 98. Checklist avant publication
- Parcours de lancement, garage, conduite, pause, mission, recharge et sauvegarde validé.
- Tests automatisés réussis sur la version candidate.
- Aucun bug bloquant connu.
- HUD et commandes vérifiés sur les appareils annoncés.
- Contrôles de caméra, son, performance et accessibilité effectués.
- Mise à jour des documents et changelog.
- Publication sur la branche attendue, puis vérification du site en ligne.
- Plan de retour arrière préparé en cas de régression.

## 99. Communication de l'état du projet
- Les annonces doivent distinguer les fonctionnalités intégrées, testées, visibles en jeu et publiées.
- Ne jamais confondre une PR ouverte avec une mise à jour du site live.
- Mentionner les limitations et les bugs connus.
- Donner une version et une date aux changements importants.
- La liste de tâches doit refléter le vrai état du dépôt.

## 100. Principe de qualité finale
E-Scooter World doit viser un monde ouvert cohérent, une conduite agréable, des scooters distincts, des missions intéressantes et une expérience stable. La quantité de contenu ne doit jamais être obtenue au prix de systèmes cassés, d'une ville incohérente ou de fonctions annoncées mais absentes. Toute nouvelle fonctionnalité doit renforcer le jeu existant, être testée et rester clairement documentée.


## 101. Résistance au roulement selon la surface
- La résistance au roulement doit être réellement consommée par la simulation, et non rester une donnée de catalogue inutilisée.
- La route conserve la référence de réglage, tandis que le trottoir et le terrain peuvent modifier progressivement la décélération.
- Le facteur de surface doit être borné et testé pour éviter un arrêt instantané ou une accélération involontaire.
- Les paramètres visuels, audio et physiques doivent partager le même profil de surface.

## 102. Batterie vide et avertissement
- Une batterie faible doit déclencher un avertissement clair, avec une temporisation ou un état pour éviter les messages répétés.
- Une batterie vide ne doit plus fournir d'accélération moteur.
- La vitesse peut diminuer progressivement vers un état de déplacement très lent, sans immobilisation brutale.
- Une recharge doit réinitialiser l'état d'avertissement de façon cohérente.
- Le HUD, le cockpit et les missions doivent afficher la même valeur de batterie.

## 103. Équilibrage de la consommation
- La consommation doit dépendre du mode de vitesse, de la puissance sollicitée et de l'état de conduite.
- Le mode ECO doit prolonger l'autonomie sans devenir le seul mode jouable.
- Le mode SPORT doit avoir un coût clairement supérieur.
- Les améliorations de batterie doivent augmenter l'autonomie selon des valeurs testées.
- Les missions longues doivent proposer des bornes ou des solutions de recharge raisonnables.

## 104. Vérification des états de batterie
- Batterie pleine, normale, faible et vide doivent être testées.
- Les transitions de recharge et de conduite ne doivent pas doubler la consommation.
- Une pause ne doit pas consommer la batterie.
- Un changement de scooter doit charger la batterie sauvegardée du véhicule choisi.
- Les valeurs NaN, négatives ou supérieures à 100 doivent être normalisées.


## 105. Cartographie physique des surfaces par quartier
- Le profil d'adhérence doit correspondre aux chaussées réellement construites dans tous les quartiers accessibles.
- Les avenues centrales et orientales, les rues transversales et les trottoirs doivent être distingués du terrain hors route.
- Une extension de ville doit ajouter ses coordonnées au catalogue de surfaces et à ses tests automatisés.
- La détection doit rester bornée, lisible et sans zones d'adhérence accidentellement extrêmes.
- Une validation visuelle reste nécessaire pour confirmer que les limites de chaussée et les profils physiques coïncident dans le navigateur.

## 106. Tests de régression des surfaces dans les extensions urbaines
- Vérifier les profils de route sur chaque avenue et au centre de plusieurs intersections.
- Vérifier les trottoirs de chaque quartier pour éviter que la simulation ne traite une chaussée comme de l'herbe.
- Vérifier que les coordonnées hors chaussée gardent le profil hors route.
- Exécuter les tests du catalogue à chaque changement de géométrie ou de réseau routier.
- Documenter les rues non encore couvertes par la détection et ne pas annoncer une simulation de surface complète avant leur intégration.


## 107. Cockpit première personne avec guidon visible
- La caméra en conduite doit se situer derrière le guidon et non devant la colonne de direction.
- Les deux poignées, leviers de frein, câbles et écran LCD doivent rester visibles dans la partie basse de l'image sans masquer la route.
- Le cadrage doit conserver une perspective naturelle et une hauteur de regard cohérente avec la posture du pilote.
- L'écran cockpit affiche les mêmes vitesse, mode et batterie que le HUD, avec mise à jour en temps réel.
- La caméra doit garder une transition douce vers les autres vues et ne jamais traverser le modèle du scooter.
- Les vibrations et le mouvement de suspension restent subtils : pas de secousses excessives ni de flou qui gêne la conduite.
- La validation visuelle doit vérifier les virages, les freinages, les bosses, la vue libre et les résolutions différentes.

## 108. Critères d'acceptation du guidon en vue immersive
- Au démarrage de la conduite, le guidon est clairement présent dans le bas du champ de vision.
- Les poignées et leviers sont visibles des deux côtés et ne disparaissent pas lors d'un braquage modéré.
- Le LCD est lisible à une taille raisonnable sans détourner toute l'attention de la route.
- Le cadrage ne donne pas l'impression que le joueur est placé devant la trottinette.
- Le test de caméra vérifie la position derrière le cockpit, l'orientation de regard et la transition à l'arrêt.
- Toute modification de caméra doit être vérifiée visuellement dans le navigateur avant d'être annoncée comme terminée.
