# THE TOWER — Idle Defense

A browser-based idle / incremental tower-defense game. Defend a central tower, buy in-run upgrades with Cash, earn Coins, and strengthen permanent Workshop upgrades between runs.

**Active development branch:** `feature/acid-overdrive-v16`  
**Baseline:** `Game` branch (existing V1.5-era playable build)  
**V1.6 direction:** **ACID OVERDRIVE** — psychedelic cosmic arcade, ultraviolet voids, liquid neon, strange dimensional enemies, and readable tactical controls.  
**Platforms:** Desktop and mobile browsers  
**Stack:** HTML5 Canvas, vanilla JavaScript, CSS  
**Owner:** Geo / Smilley222

## Play

Open [index.html](index.html) in a modern browser. The game is client-side and has no build step or dependency installation.

For public hosting, enable GitHub Pages in **Settings → Pages → Build and deployment → Deploy from a branch**. Choose the `Game` branch and `/(root)` folder. A Pages URL is not proof of deployment until GitHub confirms it.

## Core loop

- The central tower automatically attacks incoming enemies.
- Enemies approach from the battlefield edges in waves.
- Defeating enemies gives run-only Cash for temporary upgrades.
- Coins support permanent Workshop progression.
- Auto Wave, manual wave starts, pause and speed controls support active and idle-friendly play.

## V1.6 visual direction

- Deep ultraviolet / near-black cosmic environments.
- Acid cyan, hot magenta, radioactive lime and spectral violet accents.
- Slow ambient gradients and restrained atmospheric motion.
- Existing battlefield, HUD, upgrade panels and controls receive the new visual skin.
- Readability, reduced-motion preferences and lightweight browser performance take priority over visual noise.

## Compatibility and saves

The V1.6 visual pass is presentation-only: it does not intentionally change combat formulas, progression, input bindings or save structure. Existing browser saves should remain compatible. Use the in-game Export Save / Import Save controls when moving between browsers or devices.

## Repository notes

- `index.html`: playable browser game
- `arcade.html`: GEO Arcade integration page
- `archive/`: preserved earlier implementation(s)
- `docs/GAME_DESIGN.md`: design overview
- `docs/ROADMAP.md`: milestone plan
- `CHANGELOG.md`: release history

## Development rules

1. Preserve the existing vanilla JS / Canvas architecture unless a measured need justifies change.
2. Keep the game usable on modest hardware, including the ThinkPad T420.
3. Verify combat, wave controls, pause, speed, Workshop, save import/export and responsive layouts after gameplay changes.
4. Keep visual effects optional or restrained when reduced motion is requested.
5. Update the design docs and changelog with each milestone.

## Rights

Copyright © Geo / Smilley222. All rights reserved. No open-source license has been granted.
