# PDA Architecture — Paris studio portfolio (desktop)

- Awwwards detail: https://www.awwwards.com/sites/pda-architecture
- Original English site: https://pda.archi/en
- Inspected at 1440 × 1000. The hero uses a full-viewport aerial view of Paris rooftops, with a small logo and compact white navigation aligned across the top, a pale pill “Contact us” action, and the statement “Build where the city is already built” near the lower edge. The image supplies context and texture without a separate card container.
- Scrolling reveals a quiet pale information band above a full-bleed building photograph with a centered white project-category statement. The page scroll is managed by a `.lenis` element while the document body itself is overflow-hidden; wheel input only registered after moving the pointer over the canvas.
- The menu opens as a near-black full-screen panel. Large left-aligned links form one column, while agency contact details sit at the left edge and language selection at the bottom. The close button exposed `aria-expanded="true"` and `aria-label="Close menu"` when open. A cookie banner remained visible; no preference was selected.
- Awwwards lists project gallery, filter, page-transition, video-player and before/after animations. This pass verified the hero, scroll to a project statement and menu, not every listed effect. No code or media was copied; site implementation reuse rights are unverified.
- FibreHood application: use real neighborhood or installation photography behind short, high-contrast statements, then let a simple scroll lead into practical coverage and plan content. Retain normal wheel, keyboard and reduced-motion access if using custom scrolling.
- Private desktop captures: `pda-architecture-desktop.png`, `pda-projects-desktop.png` and `pda-menu-desktop.png`.
