# Scooter realism work — tyre and front-end feedback

This update focuses on visible, understandable mechanical response before adding more world features.

## Implemented
- Front fork now rotates around its steering axis using the smoothed steering angle; wheelie tilt remains a separate effect.
- Both wheel groups visibly spin from signed vehicle speed, so forward and reverse motion animate consistently.
- Added a small reusable wheel feedback module for signed wheel rotation, bounded tyre slip, suspension-load feedback and a bounded braking load-transfer estimate.
- Added deterministic Node tests for forward/reverse rotation, low-grip slip, bounded compression, braking load transfer and invalid input handling.

## Current realism limits
The game still uses a lightweight browser simulation, not a full rigid-body/tire solver. Geometry, rider animation, wheel contact, braking and suspension still need an iterative visual/feel pass. These helper values are game tuning parameters, not real scooter engineering specifications. No claim of exact real-world behavior is made until browser playtests validate it.
