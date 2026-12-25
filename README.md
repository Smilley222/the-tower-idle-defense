# THE TOWER — Idle Defense

A neon sci-fi idle/incremental tower-defense browser game. Defend a central tower, buy upgrades with in-run Cash, collect Coins on defeat, and improve the permanent Workshop for your next run.

**Current release:** V1.5 (`Game` branch)  
**In development:** V1.6 **ACID OVERDRIVE** — psychedelic cosmic arcade  
**Platforms:** Desktop browser (including Ubuntu/Firefox) and mobile browsers  
**Stack:** HTML5 Canvas, vanilla JavaScript, CSS  
**Owner:** Geo / Smilley222

## Play
Open [index.html](index.html) in a modern browser. The game is client-side, with no build step or dependency installation.

For public hosting, enable **GitHub Pages** in **Settings → Pages → Build and deployment → Deploy from a branch**. Choose the `Game` branch and `/(root)` folder, then save. Once GitHub reports deployment, the intended public link is:
https://smilley222.github.io/the-tower-idle-defense/

**Note:** GitHub Pages deployment is a separate setting. Uploading this repository does not by itself confirm that Pages is live.

## How to play
- The central tower fires at enemies automatically.
- Enemies approach from the edges in waves.
- Defeating enemies gives **Cash** for temporary Attack, Defense, and Utility upgrades.
- When the tower falls, earn **Coins** based on your wave and kills.
- Spend Coins on permanent Workshop upgrades. These apply **starting with the next run**.
- Unlock achievements automatically for bonus Coins; rewards are saved immediately.
- Watch for temporary upgrade **deals** (25% off for 3 waves) during a run.
- Open the **Theme Gallery** to search and preview the seven visual themes.
- Toggle Auto Wave or manually start the next wave after the current one ends.

## Keyboard shortcuts
| Key | Action |
| --- | --- |
| Space | Pause / resume |
| G | Cycle 1× → 2× → 4× |
| A | Toggle Auto Wave |
| N | Start next wave when ready |
| W | Switch Run / Workshop |
| 1, 2, 3 | Attack / Defense / Utility upgrades |
| 4 | Achievements |
| T | Cycle visual themes |
| Esc | Close the theme gallery |
| R | Restart after game over |

Touch controls are available in the interface.

## Saves
- Permanent Workshop progress is stored locally in your browser (key `THE_TOWER_IDLE_SAVE_V1`).
- Use the game's **Export Save** and **Import Save** features when changing browsers, devices, or site origins.
- Browser storage is not synced across devices automatically. Clearing browser data can delete the save.
- If stored save contents can be retrieved but not understood, a recovery warning offers the exact original as a download. The game backs it up under a unique `THE_TOWER_IDLE_SAVE_V1_RECOVERY_…` browser-storage key before allowing fresh progress to save. If storage cannot be read or the backup fails, saving stays disabled to protect the original; use **Export Save** for temporary progress and reload to retry. If storage cannot be read at all, the original cannot be downloaded either. Keep recovery downloads for troubleshooting; they may need repair before they can be imported.

## Repository contents
- `index.html`: Current playable browser game
- `archive/the_tower_defense_v1.html`: Preserved initial implementation
- `docs/GAME_DESIGN.md`: Game design overview
- `docs/ROADMAP.md`: Planned development
- `CHANGELOG.md`: Release history

## Status
V1.5 includes everything from V1.1 plus a six-theme gallery with search and previews, responsive touch-friendly controls, achievements with bonus Coins, temporary upgrade deals, and a rebalanced Cash/Coins/Workshop economy. Boss encounters, living-tower evolution, dynamic events, prestige, offline progress, and controller support are planned, **not implemented**.

## V1.6 visual direction

- Deep ultraviolet / near-black cosmic environments.
- Acid cyan, hot magenta, radioactive lime and spectral violet accents.
- Slow ambient gradients and restrained atmospheric motion.
- Existing battlefield, HUD, upgrade panels and controls receive the new visual skin.
- Readability, reduced-motion preferences and lightweight browser performance take priority over visual noise.

## Development rules

1. Preserve the existing vanilla JS / Canvas architecture unless a measured need justifies change.
2. Keep the game usable on modest hardware, including the ThinkPad T420.
3. Verify combat, wave controls, pause, speed, Workshop, save import/export and responsive layouts after gameplay changes.
4. Keep visual effects optional or restrained when reduced motion is requested.
5. Update the design docs and changelog with each milestone.

## Rights
Copyright © Geo / Smilley222. All rights reserved. No open-source license has been granted.
