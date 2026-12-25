# Changelog

## V1.6 — ACID OVERDRIVE (development)
- Started a dedicated feature branch from the existing `Game` baseline.
- Added **Acid Overdrive** as the seventh visual theme and the new default: ultraviolet void, acid-neon palette, a slow liquid tunnel that warps harder as Tower Integrity drops, and eye-shaped enemies.
- The other six themes are unchanged from V1.5. A saved theme is kept, except Obsidian Forge (the old automatic default), which switches to Acid Overdrive once.
- Kept the initial pass presentation-only to protect combat behavior and existing save data.
- Added reduced-motion handling for the new ambient effects.
- Reconciled project documentation around the V1.6 direction and implementation sequence.

Gameplay additions (bosses, new enemy behaviors, abilities, offline progression and expanded automation) remain planned until implemented and verified.

## V1.6 — save recovery protection
- Preserve unreadable saves in a verified, uniquely named browser-storage backup before allowing replacement.
- Add a persistent recovery warning and original-save download; block writes if storage cannot be read or backup fails.
- Clarify when an imported save is available only for the current session because saving is unavailable.

## V1.5 — theme gallery, achievements and economy pass
- Added a six-theme gallery with search and live previews (replaces the theme dropdown); press **T** to cycle or open the gallery.
- Added an **Achievements** tab with 8 milestones that award bonus Coins; rewards save immediately and never reset.
- Added temporary **upgrade deals** (25% off, 3 waves) with a deal banner and discounted price display.
- Added lifetime totals (`totalKills`, `totalWaves`) and achievement flags to the save, with backward-compatible import.
- Rebalanced Workshop costs and the Cash/Coins economy, and added live Cash/kill and next-wave coin previews.
- Improved mobile layout: larger touch targets, scrollable sidebar and a compact theme button.
- Hardened save import validation for the new fields.

## V1.1 — playable browser demo
- Corrected simulation time scaling for 1×, 2× and 4×.
- Added pause / resume and manual **Next Wave** control.
- Added keyboard shortcuts alongside touch controls.
- Improved responsive UI and combat feedback.
- Preserved and validated Workshop save data via `THE_TOWER_IDLE_SAVE_V1`.
- Added Workshop save export/import.
- Allowed spending earned Coins after game over before starting the next run.
- Applied Workshop upgrades to subsequent runs rather than mid-run.
- Added personal best wave tracking.

## V1.0 — initial prototype
- Single central auto-firing tower.
- Normal, Fast and Tank enemy waves.
- Cash-based in-run Attack, Defense and Utility upgrades.
- Permanent Coin-based Workshop progression.
- Canvas combat visuals and neon UI.
