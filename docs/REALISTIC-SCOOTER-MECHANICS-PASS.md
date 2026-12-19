# Scooter realism work — tyre and front-end feedback

This update focuses on visible, understandable mechanical response before adding more world features.

## Implemented
- Front fork now rotates around its steering axis using the smoothed steering angle; wheelie tilt remains a separate effect.
- Both wheel groups visibly spin from signed vehicle speed, so forward and reverse motion animate consistently.
- Added a small reusable wheel feedback module for signed wheel rotation, bounded tyre slip, suspension-load feedback and a bounded braking load-transfer estimate.
- Added deterministic Node tests for forward/reverse rotation, low-grip slip, bounded compression, braking load transfer and invalid input handling.

## Current realism limits
The game still uses a lightweight browser simulation, not a full rigid-body/tire solver. Geometry, rider animation, wheel contact, braking and suspension still need an iterative visual/feel pass. These helper values are game tuning parameters, not real scooter engineering specifications. No claim of exact real-world behavior is made until browser playtests validate it.


## Automatic stop dismount and remount
- After the scooter is fully stopped and throttle released for a short delay, rider enters a transition to a standing side position.
- The camera smoothly moves from cockpit to a side/standing framing, and rider position/pose is blended instead of popping instantly.
- Throttle while standing first requests remount; motor acceleration is inhibited during the dismount and while fully standing.
- This is a first procedural transition using the existing mannequin, not yet a full foot-by-foot skeletal animation. Visual browser QA is still needed to refine foot placement, hand release and scooter support.
