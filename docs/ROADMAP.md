# Development Roadmap — THE TOWER

## Baseline
The `Game` branch is the existing playable baseline. Repository documentation previously lagged behind the V1.5-era game, so release labels and implemented features must be verified against source before being called shipped.

## V1.6 — ACID OVERDRIVE

| Milestone | Focus | Status |
| --- | --- | --- |
| 1 | Visual skin: ultraviolet palette, cosmic atmosphere, readable neon HUD | In progress on feature branch |
| 2 | Combat feel: tower glow, projectile trails, impact feedback, lightweight particles | Planned |
| 3 | Enemy expansion: distinct silhouettes, behaviors and wave roles | Planned |
| 4 | Boss encounters with readable telegraphs and phase changes | Planned |
| 5 | Active abilities with cooldowns and clear tactical feedback | Planned |
| 6 | Workshop evolution, automation and offline progression safeguards | Planned |
| 7 | More achievements, balancing, accessibility and performance pass | Planned |

## Implementation order
1. Establish a visual-only baseline without touching simulation or save logic.
2. Verify the existing game still runs and saves correctly.
3. Add combat presentation and enemy variety in isolated changes.
4. Introduce bosses and abilities with explicit balancing.
5. Expand idle systems only after economy and offline exploit safeguards are tested.
6. Update README, design docs and changelog before release.

## Release checklist
- [ ] Early waves and upgrade affordability verified.
- [ ] 1× / 2× / 4× speed behavior verified.
- [ ] Pause, manual waves, auto waves, death and restart verified.
- [ ] Workshop and legacy save compatibility verified.
- [ ] Export/import save verified.
- [ ] Desktop Firefox and mobile viewport verified.
- [ ] Reduced-motion behavior verified.
- [ ] Documentation and changelog updated.
