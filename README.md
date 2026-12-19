# E-Scooter World 🛴

**Un jeu de conduite et d'exploration 3D de trottinette électrique, jouable directement dans le navigateur.**

E-Scooter World est un projet indépendant en développement. Son objectif est de proposer une conduite agréable, une ville cohérente, plusieurs trottinettes, un garage fonctionnel et, progressivement, un monde ouvert plus vaste.

> **Version actuelle : prototype jouable 0.4.10.** Cette version comprend une première zone urbaine, une première simulation enrichie (inertie, adhérence progressive, suspension et inclinaison) avec une figure de wheelie contrôlée en jeu, un profil solo local, 18 jetons lumineux à collectionner avec récompenses persistantes, 4 badges de découverte, une mission de chasse aux jetons, une course urbaine à checkpoints chronométrés avec record personnel et récompenses, une place urbaine et une station de recharge comme points d'intérêt, un catalogue initial de véhicules, des missions, des commandes configurables, des contrôles tactiles et une caméra cockpit à la première personne relevée pour mieux voir la route, guidon et écran LCD 3D affichant la vitesse et la batterie en direct, regard libre par glissement souris/tactile, compteur HUD gradué en km/h, suspension et roues animées, posture du pilote qui réagit à l'accélération et aux virages, animation de sortie de cockpit vers une position à pied après un arrêt complet puis retour progressif en accélérant, wheelie de jeu progressif lié à la vitesse et à l'accélération, et petit saut virtuel. Le rendu de la scène 3D a reçu un correctif de la boucle d'animation. Le monde ouvert étendu, les améliorations mécaniques détaillées, les comptes en ligne et le multijoueur restent à développer. La direction visuelle du prototype utilise une identité sombre, urbaine et premium, avec une interface responsive et des effets mesurés. L'objectif visuel est une finition remarquable et cohérente sur tous les écrans, qui sera validée par des comparaisons réelles dans le navigateur.

## Jouer en ligne

Après activation et réussite du déploiement GitHub Pages, le jeu sera disponible à :

**https://raphaelkatan466-creator.github.io/E-Scooter-World/**

Consultez l'onglet **Actions** du dépôt pour vérifier le statut de la publication automatique.

## Télécharger et lancer sous Windows

1. Sur la page du dépôt, cliquez sur **Code → Download ZIP**.
2. Décompressez l'archive dans un dossier.
3. Double-cliquez sur `start.bat`.
4. Le jeu s'ouvre dans le navigateur via `http://localhost:8000`.

Python 3 et une connexion Internet sont nécessaires. Three.js et certaines ressources sont chargés depuis des CDN.

## Commandes

| Action | Commande initiale |
| --- | --- |
| Accélérer | `Z` (AZERTY) ou `↑` |
| Mode ECO / NORMAL / SPORT BOOST | `1` / `2` / `3` ou boutons de mode dans le HUD (mobile : bouton MODE VITESSE) |
| Wheelie / équilibre en jeu | Maintenir `Espace` à vitesse suffisante, puis doser l’accélérateur |
| Petit saut virtuel | `Maj` gauche/droite (à vitesse suffisante) |
| Freiner / marche arrière à l'arrêt | `S` ou `↓` |
| Tourner à gauche | `Q` (AZERTY) ou `←` |
| Tourner à droite | `D` ou `→` |
| Vue de conduite | Première personne permanente |
| Mettre en pause | `Échap` |

Les commandes par défaut sont adaptées au clavier AZERTY français (`ZQSD`) ; les flèches restent une alternative. Les touches de conduite et la pause peuvent être modifiées dans **Paramètres → Commandes clavier**. La vue reste verrouillée à la première personne. Faites glisser la souris sur la scène 3D pour regarder autour de vous ; le bouton **REGARD : ON / SOURIS LIBRE** permet de désactiver ou réactiver ce mouvement sans bloquer le curseur. Les flèches restent disponibles comme commandes alternatives.

Sur téléphone et tablette, les commandes tactiles comprennent la direction, le frein, l'accélération et la pause ; faites glisser un doigt sur la scène 3D pour regarder autour de vous. Le bouton de regard permet aussi de désactiver ce geste. Une prise en charge initiale des manettes compatibles avec l'API Gamepad du navigateur est également présente.

## Contenu déjà présent

- Scène 3D temps réel avec **Three.js**.
- Menu d'accueil, garage, paramètres, missions, HUD et pause.
- Première zone urbaine avec routes, marquages, trottoirs, passages piétons, bâtiments, vitrines, balcons, enseignes, éclairage, arbres et mobilier.
- Piétons animés et véhicules décoratifs.
- Trottinette 3D et pilote stylisé, roues animées, détails mécaniques, éclairage et peinture personnalisable.
- Conduite avec accélération progressive, freinage, marche arrière, direction, suspensions visuelles et collisions simplifiées.
- Vue immersive à la première personne, verrouillée autour du poste de conduite.
- Interface de vitesse, batterie de jeu, horloge et mini-carte.
- Catalogue de quatre modèles de trottinettes, achat et sélection avec crédits et niveaux.
- Missions de découverte, de distance et de chasse aux jetons, progression en XP et récompenses.
- 12 collectibles lumineux visibles sur la mini-carte, récompenses de crédits/XP, collecte persistante et 4 badges d'exploration.
- Nouveaux lieux d'intérêt : place urbaine et station de recharge décorative.
- Course urbaine à cinq checkpoints puis retour au départ, chronomètre live, record personnel local, récompense de crédits/XP et portes de course visibles pendant l'activité.
- Profil solo local : crédits, niveau, véhicules, couleurs, paramètres et commandes.
- Réglages graphiques et son moteur synthétique.

## Version 0.4.12 — Quartier Est

- Extension de la première zone par un nouveau quartier résidentiel et commercial relié au réseau routier.
- Ajout de deux avenues, de rues transversales, de trottoirs, de marquages et de façades cohérentes.
- Ajout d'un petit parc de quartier avec chemin, bancs et arbres.
- Cette extension reste une première étape d'expansion : la grande ville ouverte, le trafic IA avancé et les véhicules conduisibles restent à développer.

## Version 0.4.13 — Activités du quartier Est

- Ajout de six collectibles persistants dans le nouveau quartier et le parc.
- Ajout d'une mission de découverte du parc Est avec destination et récompense.
- La collection et son badge final s'adaptent maintenant au catalogue complet de 18 jetons.

## Version 0.4.14 — Recharge en borne

- Les bornes de recharge deviennent interactives : arrêt à proximité puis touche R ou bouton tactile.
- La batterie passe à 100 % avec un retour HUD, cockpit et notification.
- Ajout d'une borne supplémentaire près du parc Est et d'une commande configurable dans les réglages.
- Recharge refusée si le joueur est trop loin, roule encore ou si la batterie est déjà pleine.

## Version 0.4.15 — Repérage des quartiers

- Le HUD indique maintenant automatiquement le quartier central, est ou ouest selon la position du joueur.
- Le libellé change pendant l'exploration pour mieux orienter le joueur dans la ville étendue.

## Feuille de route

1. Continuer de stabiliser les sensations de conduite, les collisions et les contrôles sur chaque appareil.
2. Améliorer le modèle 3D du scooter et du pilote, leurs animations et les matériaux, puis valider visuellement le cockpit LCD, les transitions à pied et la sensation de wheelie sur PC/mobile.
3. Agrandir la zone urbaine avec des rues, commerces, parkings et points d'intérêt cohérents.
4. Développer les pièces, améliorations et fonctions d'atelier du garage.
5. Étendre les missions, activités, progression et économie.
6. Construire de nouvelles régions : centre-ville, campagne, littoral, montagne et zone industrielle.
7. Ajouter météo, circulation et interactions du monde.
8. Étudier une architecture serveur sûre pour les comptes, les sauvegardes en ligne et le multijoueur.

## Cahier des charges maître

Le document directeur qui décrit la vision complète, les fonctionnalités cibles, les règles de conservation du travail existant, les phases de développement et les critères de validation se trouve dans [docs/CAHIER-DES-CHARGES-MAITRE.md](docs/CAHIER-DES-CHARGES-MAITRE.md). Il doit être lu avant toute modification majeure du jeu.

## Suivi du projet

- [Cahier des charges maître](docs/CAHIER-DES-CHARGES-MAITRE.md)
- [Journal des modifications](CHANGELOG.md)
- [Grille de tests](docs/TESTS.md)

## Technologies et organisation

- HTML, CSS et JavaScript
- [Three.js](https://threejs.org/) pour le rendu 3D
- Module `src/gameplay/progression.mjs` pour le profil solo, les achats, les missions et les contrôles
- Tests automatiques Node.js dans `tests/`
- GitHub Actions et GitHub Pages pour le déploiement web statique

## Structure

```text
E-Scooter-World/
├── .github/workflows/deploy-pages.yml
├── docs/
├── src/
│   ├── gameplay/progression.mjs
│   └── main.js
├── tests/
├── index.html
├── styles.css
├── start.bat
├── README.md
└── CHANGELOG.md
```

Le workflow GitHub Actions vérifie la syntaxe, exécute les tests automatiques puis tente de publier le site à chaque mise à jour de `main`.

## Activer GitHub Pages

1. Ouvrez **Settings** dans ce dépôt.
2. Sélectionnez **Pages** dans le menu latéral.
3. Dans **Build and deployment**, choisissez **GitHub Actions** comme source.

## Limites actuelles

La ville est encore une zone compacte ; les piétons et véhicules sont principalement décoratifs. La physique est une simulation de jeu simplifiée et ne constitue pas un modèle technique d'un véhicule réel. Le profil est stocké localement sur l'appareil : il n'existe pas encore de compte, de synchronisation cloud ou de multijoueur. Le garage et le catalogue ne couvrent pas encore toutes les pièces, améliorations et personnalisations du cahier des charges.

## Description courte proposée

Jeu 3D de trottinette électrique : conduite, exploration, garage et missions dans une ville en construction, jouable directement dans le navigateur.
