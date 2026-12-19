# E-Scooter World — plan de réalisme conduite et animation

Ce document complète le cahier des charges principal. Il distingue le réalisme visuel, le réalisme des sensations et les fonctionnalités réellement validées. Le modèle reste une simulation ludique et ne fournit aucune consigne de conduite réelle.

## Principes de conduite
- Une accélération progressive avec inertie, courbe moteur, résistance au roulement et traînée dépendante de la vitesse.
- Une direction à réponse progressive, avec un angle maximal qui diminue quand la vitesse augmente.
- Une trajectoire cohérente avec l'empattement et l'angle de direction, sans rotation sur place à grande vitesse.
- Une adhérence variable selon les surfaces du monde, avec saturation de la force latérale, dérive limitée et récupération.
- Une inclinaison visuelle qui suit l'accélération latérale, avec limites et amortissement pour éviter les oscillations artificielles.
- Un transfert de charge au freinage et à l'accélération, visible par la compression et la détente des suspensions.
- Un wheelie de jeu distinct du modèle de virage, avec montée progressive, point d'équilibre, contrôle, récupération et retour au sol amorti.
- Une animation de roues synchronisée avec la vitesse et une rotation de direction visible à la roue avant.

## Suspension et châssis
- Suspension avant et arrière séparées, modélisées comme des ressorts amortis.
- Compression lors du freinage, détente sous accélération, réaction aux irrégularités du revêtement et à l'atterrissage d'un saut virtuel.
- Limitation de débattement, amortissement et tests contre les vibrations numériques.
- Les mouvements du châssis, de la fourche, des roues et de la caméra doivent être cohérents entre eux, sans déformation arbitraire.
- Les roues gardent leur axe, le pneu reste circulaire et les pièces de freinage ne traversent pas la jante lors des animations.

## Posture du pilote
- Centre de masse visuel qui suit l'accélération, le freinage et le virage avec une amplitude réduite et crédible.
- Inclinaison du torse dans les virages, genoux fléchis, bras légèrement absorbants, mains restant près des poignées.
- La tête suit doucement la direction du regard et reste stable par rapport au mouvement du châssis.
- Pas de membres traversant le guidon, le casque ou le corps; pose de départ, arrêt, wheelie, petit saut et retour au sol séparés.
- Transition cockpit / vue externe / position à pied fluide, uniquement lorsque la trottinette est arrêtée; aucune marche complète n'est annoncée tant qu'une vraie animation de déplacement n'est pas implémentée.

## Audio et feedback
- Son moteur synthétique lié à la vitesse et à la charge d'accélération, sans saut brusque de fréquence.
- Bruit de roulement variable selon la surface et la vitesse; freinage et impacts doux avec retour caméra mesuré.
- Indicateurs HUD et LCD synchronisés, frein arrière / feu stop, éclairage avant et niveau batterie.
- Feedback audio et visuel optionnel, réglable et désactivable.

## Tests de réalisme et stabilité
- Direction lente, direction à haute vitesse, contre-braquage visuel et retour au neutre.
- Grip élevé, grip faible, changement de surface et perte/récupération de traction.
- Virage soutenu, freinage en virage et accélération en sortie de courbe.
- Freinage fort, accélération, roues sur obstacle, suspension compressée et retour stable.
- Wheelie progressif, maintien, déséquilibre et retour au sol.
- Collision, limite de carte, marche arrière, arrêt, recharge et changement de trottinette.
- Tests avec dt nul, dt variable, pause / reprise, FPS bas, clavier, tactile et gamepad.
- Toute amélioration doit garder les missions, la progression, les collectibles, le garage, les contrôles remappables et la sauvegarde compatibles.

## Étapes à réaliser
1. Dynamique de direction, adhérence, glissement et inclinaison : première base ajoutée dans la branche 0.6.0.
2. Suspension avant/arrière extraite dans un module testable, avec transfert de charge, ondulation de surface et posture wheelie; tests de débattement, freinage, accélération, retour neutre et dt nul. La posture pilote possède désormais un contre-roll du casque explicitement relié aux meshes.
2. Améliorer le transfert de masse, les suspensions, le freinage et les réactions du pilote.
3. Refaire les animations du pilote en articulations hiérarchisées avec poses distinctes (assis/conduite, wheelie, saut, arrêt).
4. Ajouter collisions physiques de roues/châssis et une réponse d'impact non punitive, puis un système de dommages purement ludique.
5. Affiner les modèles 3D, matériaux, câbles, freins, pneus, écrans LCD, feux et pièces mécaniques.
6. Ajouter une météo et des surfaces plus variées avec effet visuel et comportement cohérent, en restant lisible et performant.
7. Étendre la ville en quartiers connectés avec circulation IA et missions, en gardant routes, trottoirs, collisions et itinéraires cohérents.
8. Comparer les sensations en navigateur sur PC et mobile; publier seulement les fonctionnalités réellement validées.

## Référence artistique
S'inspirer de la lisibilité des commandes, de la fluidité des mouvements, de la qualité des modèles et de l'impression d'espace d'un jeu de trottinette populaire comme ProRiders, sans reprendre ses modèles, scripts, cartes, sons, UI exacte ou éléments protégés. E-Scooter World doit conserver sa propre identité, son contenu et ses systèmes.
