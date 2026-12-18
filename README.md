# E-Scooter World

**Un jeu de conduite 3D de trottinette électrique, jouable directement dans le navigateur.**

E-Scooter World est un projet indépendant en développement. Son ambition : réunir une conduite agréable, un quartier urbain vivant, un garage personnalisable et, progressivement, un vaste monde ouvert. Le jeu s'inspire des qualités générales des jeux de conduite et de simulation, tout en développant son propre univers, ses propres modèles et ses propres systèmes.

> **Version actuelle : prototype jouable 0.2.0.** Cette version propose une première zone de démonstration ; elle ne représente pas encore le jeu final ni un monde ouvert de grande taille.

## Télécharger et jouer

[**Télécharger E-Scooter World 0.2.0 (ZIP)**](https://raphaelkatan466-creator.github.io/E-Scooter-World/E-Scooter-World-0.2.0.zip)

1. Téléchargez l'archive ci-dessus.
2. Décompressez-la.
3. Ouvrez le dossier `e-scooter-world`.
4. Sous Windows, double-cliquez sur `start.bat`.
5. Le navigateur ouvre le jeu sur [http://localhost:8000](http://localhost:8000).

Python 3 est requis. Le jeu charge Three.js depuis jsDelivr et les polices depuis Google Fonts : une connexion Internet est donc nécessaire.

Si le navigateur ne s'ouvre pas automatiquement, rendez-vous sur `http://localhost:8000`.

## Jouer en ligne

Après activation de GitHub Pages dans les paramètres de ce dépôt, le jeu sera disponible à l'adresse :

[**Jouer à E-Scooter World**](https://raphaelkatan466-creator.github.io/E-Scooter-World/)

Pour activer la publication la première fois :
1. Ouvrez **Settings** dans ce dépôt GitHub.
2. Sélectionnez **Pages** dans le menu latéral.
3. Dans **Build and deployment**, choisissez **GitHub Actions** comme source.

Le workflow de ce dépôt reconstruit et vérifie l'archive source, puis publie automatiquement le prototype et une archive ZIP téléchargeable à chaque mise à jour de la branche `main`.

## Commandes

| Action | Clavier |
| --- | --- |
| Accélérer | `W` ou `↑` |
| Freiner / marche arrière à l'arrêt | `S` ou `↓` |
| Tourner à gauche | `A` ou `←` |
| Tourner à droite | `D` ou `→` |
| Changer de caméra | `C` |
| Mettre en pause | `Échap` |

Sur téléphone et tablette, des commandes tactiles sont disponibles. Les manettes compatibles avec l'API Gamepad du navigateur sont également prises en charge.

## Contenu du prototype

- Scène 3D temps réel construite avec **Three.js**.
- Menu d'accueil, garage, paramètres et interface de conduite.
- Premier quartier avec routes et trottoirs texturés, bâtiments, toitures, vitrines, balcons, enseignes, éclairage, arbres et mobilier urbain.
- Piétons animés et véhicules décoratifs.
- Trottinette 3D avec pilote, roues animées, détails mécaniques, éclairage et peinture personnalisable.
- Conduite avec accélération progressive, freinage, marche arrière, direction, inclinaison, inertie simplifiée et collisions de jeu.
- Caméra à la troisième personne et vue pilote.
- HUD avec vitesse, batterie de jeu, horloge du monde et mini-carte.
- Commandes clavier, tactiles et manette compatible.
- Réglages graphiques pour adapter les performances.

## Feuille de route

1. Stabiliser les sensations de conduite, les collisions et les contrôles.
2. Agrandir le quartier avec des rues, commerces, parkings et points d'intérêt cohérents.
3. Ajouter plusieurs modèles de trottinettes et un garage plus complet.
4. Développer les missions, la progression, les achats et la personnalisation.
5. Construire de nouvelles régions : centre-ville, campagne, littoral, montagne et zone industrielle.
6. Ajouter une météo plus riche, du trafic et davantage d'activités.
7. Étudier une architecture serveur pour les comptes, les sauvegardes en ligne et le multijoueur.

## Technologies

- HTML, CSS et JavaScript.
- [Three.js](https://threejs.org/) pour le rendu 3D.
- Modules JavaScript chargés depuis jsDelivr.
- Hébergement web statique avec GitHub Pages.

## Structure du dépôt

```text
E-Scooter-World/
├── .github/
│   └── workflows/
│       └── deploy-pages.yml
├── .github/
│   ├── payload/ (fragments source reconstitués par GitHub Actions)
│   └── workflows/
│       └── deploy-pages.yml
├── payload/ (fragments source de l'archive)
└── README.md
```

L'archive contient le code complet du prototype :

```text
e-scooter-world/
├── index.html
├── styles.css
├── start.bat
└── src/
    └── main.js
```

## Limites actuelles

Cette version est un prototype. La ville est une première zone compacte ; les piétons sont décoratifs et le trafic reste limité. Les missions, les achats, les autres trottinettes, les comptes, les sauvegardes en ligne et le multijoueur ne sont pas encore développés. La physique est une simulation de jeu simplifiée et ne constitue pas un modèle technique d'un véhicule réel.

## Description courte du dépôt

Jeu 3D de trottinette électrique en monde ouvert : conduite, exploration, garage et quartier urbain, jouable dans le navigateur. Prototype indépendant en développement avec Three.js.
