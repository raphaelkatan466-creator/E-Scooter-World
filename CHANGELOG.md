# Journal des modifications — E-Scooter World

Toutes les modifications importantes du projet sont consignées ici.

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
