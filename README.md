# E-Scooter World 🛴

**Un jeu de conduite 3D de trottinette électrique, jouable directement dans le navigateur.**

E-Scooter World est un projet indépendant en développement. Son ambition est de réunir une conduite agréable, un quartier urbain vivant, un garage personnalisable et, progressivement, un vaste monde ouvert. Il s'inspire des qualités générales des jeux de conduite et de simulation, tout en développant son propre univers, ses propres modèles et ses propres systèmes.

> **Version actuelle : prototype jouable 0.3.0 (première amélioration de la simulation de conduite).** Cette version propose une première zone de démonstration ; le monde ouvert complet, les missions et le multijoueur sont encore en développement.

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

| Action | Commande |
| --- | --- |
| Accélérer | `W` ou `↑` |
| Freiner / marche arrière à l'arrêt | `S` ou `↓` |
| Tourner à gauche | `A` ou `←` |
| Tourner à droite | `D` ou `→` |
| Changer de caméra | `C` |
| Mettre en pause | `Échap` |

Le prototype prévoit des commandes tactiles pour mobile et tablette ainsi qu'une prise en charge des manettes compatibles avec l'API Gamepad du navigateur.

## Contenu du prototype

- Scène 3D temps réel construite avec **Three.js**.
- Menu d'accueil, garage, paramètres et interface de conduite.
- Première zone urbaine avec routes, trottoirs, bâtiments, vitrines, balcons, enseignes, éclairage, arbres et mobilier.
- Piétons animés et véhicules décoratifs.
- Trottinette 3D et pilote, roues animées, détails mécaniques, éclairage et peinture personnalisable.
- Conduite avec accélération progressive, freinage, marche arrière, direction et collisions de jeu.
- Caméra à la troisième personne et vue pilote.
- Interface de vitesse, batterie de jeu, horloge du monde et mini-carte.
- Réglages graphiques pour adapter les performances.

## Feuille de route

1. Stabiliser les sensations de conduite, les collisions et les contrôles.
2. Agrandir la zone urbaine avec des rues, commerces, parkings et points d'intérêt cohérents.
3. Ajouter plusieurs modèles de trottinettes et un garage plus complet.
4. Développer missions, progression, achats et personnalisation.
5. Construire de nouvelles régions : centre-ville, campagne, littoral, montagne et zone industrielle.
6. Ajouter météo, trafic et activités.
7. Étudier une architecture serveur pour les comptes, les sauvegardes en ligne et le multijoueur.

## Cahier des charges maître

Le document directeur qui décrit la vision complète, les fonctionnalités cibles, les règles de conservation du travail existant, les phases de développement et les critères de validation se trouve dans [docs/CAHIER-DES-CHARGES-MAITRE.md](docs/CAHIER-DES-CHARGES-MAITRE.md). Il doit être lu avant toute modification majeure du jeu.

## Suivi du projet

- [Cahier des charges maître](docs/CAHIER-DES-CHARGES-MAITRE.md)
- [Journal des modifications](CHANGELOG.md)
- [Grille de tests](docs/TESTS.md)

## Technologies

- HTML, CSS et JavaScript
- [Three.js](https://threejs.org/) pour le rendu 3D
- Modules JavaScript et ressources externes chargés depuis CDN
- GitHub Actions et GitHub Pages pour le déploiement web statique

## Structure

```text
E-Scooter-World/
├── .github/workflows/deploy-pages.yml
├── src/main.js
├── index.html
├── styles.css
├── start.bat
└── README.md
```

Le workflow GitHub Actions tente de publier automatiquement le site à chaque mise à jour de `main`.

## Activer GitHub Pages

1. Ouvrez **Settings** dans ce dépôt.
2. Sélectionnez **Pages** dans le menu latéral.
3. Dans **Build and deployment**, choisissez **GitHub Actions** comme source.

## Limites actuelles

Cette version est un prototype. La ville est une première zone compacte ; les piétons sont décoratifs et le trafic reste limité. Les missions, les achats, les autres trottinettes, les comptes, les sauvegardes en ligne et le multijoueur ne sont pas encore développés. La physique est une simulation de jeu simplifiée et ne constitue pas un modèle technique d'un véhicule réel.

## Description courte proposée

Jeu 3D de trottinette électrique en monde ouvert : conduite, exploration, garage et quartier urbain, jouable dans le navigateur. Prototype indépendant en développement avec Three.js.
