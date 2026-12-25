# Game Design Document — The Tower: Idle Defense

## Overview
**Genre:** Idle / incremental tower defense  
**Platform:** Web (HTML5 Canvas, vanilla JavaScript and CSS)  
**Architecture:** Client-side browser game; no build step or external engine required.  
**Core loop:** Survive waves → earn Cash → buy run upgrades → earn Coins → buy permanent Workshop upgrades → replay stronger.

## Pillars
1. Auto-combat with clear projectile, impact and damage feedback.
2. Tactical choices across Attack / Defense / Utility upgrades.
3. Permanent Workshop progression between runs.
4. Idle-friendly wave automation and adjustable game speed.
5. A distinctive psychedelic cosmic-arcade presentation that never obscures combat information.

## Tower and progression
The tower is the player's central defensive anchor. Existing stats include Damage, Attack Speed, Range, Multishot, Rapid Fire Chance, Max HP, HP Regen, Defense, Thorns, Cash/Kill, Cash Bonus and Coin Bonus.

Permanent Workshop upgrades persist between runs using the existing browser save system. Preserve the current save key and data shape unless a separately tested migration is introduced.

## Progression extras
- **Achievements:** eight milestones (kills, waves, clears, Workshop levels, Coin vault) award bonus Coins and persist in the save.
- **Upgrade deals:** an occasional 25% discount on one run upgrade for 3 waves.
- **Wave clear rewards:** `max(2, floor((3 + wave × 1.1) × Coin Bonus))` Coins per cleared wave.

## Existing enemy baseline
The documented baseline includes Normal, Fast and Tank enemy archetypes. New archetypes and boss encounters are proposed V1.6 gameplay additions, not assumed shipped features.

## Visual direction — ACID OVERDRIVE
**Mood:** 3:47 AM underground arcade colliding with a cosmic fever dream.

- Near-black ultraviolet and deep-violet space.
- Acid cyan, hot magenta, spectral purple and radioactive lime.
- Liquid gradients, distorted dimensional silhouettes, strange geometry and restrained ambient motion.
- Enemies should feel alien, surreal and increasingly uncanny.
- Tower upgrades should eventually produce visible physical / energetic mutations.
- HUD and purchase controls remain high-contrast, stable and legible.

**Visual guardrails:** psychedelic, not unreadable; atmospheric, not resource-heavy; no rapid flashing; respect `prefers-reduced-motion`.

## Hybrid gameplay direction
Combine active tactical decisions with idle-friendly progression:
- Active: choose upgrades, manage wave timing and trigger future abilities.
- Idle: optional wave automation and future offline progression with explicit balance safeguards.
- Meta: Workshop upgrades and future tower evolution.
- Challenge: enemy variants, elites and boss milestones.

These are design targets; do not label proposed systems as implemented until code and tests confirm them.

## Technical constraints
- Keep the current HTML Canvas / vanilla JS / CSS architecture.
- Prioritize low-end browser performance and mobile responsiveness.
- Preserve keyboard and touch controls.
- Keep local save compatibility and export/import behavior.
- Prefer CSS/canvas-native effects over large image assets or heavy libraries.
