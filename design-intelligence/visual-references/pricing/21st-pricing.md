# 21st.dev community pricing component

- 21st.dev detail: https://21st.dev/@Codehagen/components/pricing
- Preview: https://cdn.21st.dev/bundled/1474.html
- Listed source: https://www.prismui.tech/docs/sections/pricing
- Viewport: desktop, 1440 × 1000
- Evidence: private captures `21st-pricing-component-desktop.png`, `21st-pricing-preview-desktop.png`, and `21st-pricing-annual-desktop.png` in the session visualization folder. They are not redistributed here.

## What was inspected

The 21st.dev component index exposes a Pricing category with 197 results. This Prism UI example presents three aligned plans: Starter, Professional, and Enterprise. The middle tier is emphasized with a “Popular” marker, stronger outline, and more prominent CTA. A monthly/annual switch sits above all three plans. Interacting with it changed the preview from $50/$99/$299 to $40/$79/$239 per month and showed “billed annually.”

The detail page describes animated cards, confetti on the billing switch, responsive layout, NumberFlow price animation, industry-specific content, and dark mode. The displayed preview confirms the tier arrangement and pricing update; the confetti was not conclusively observed. Listed dependencies are `lucide-react`, `framer-motion`, `canvas-confetti`, and `@number-flow/react`. The visible code panel is demo usage, not the complete component implementation.

## Access and reuse status

The detail page labels this component MIT and links to Prism UI. Edge received HTTP 403 and a Cloudflare security verification page at the linked source. No challenge was bypassed; no source code was acquired. The original source and its full license notice were therefore not independently reviewed, so treat reuse as **not cleared** until they can be checked. The 21st.dev detail also calls for a visible backlink when copying community work; verify the current terms before any future reuse.

## FibreHood application

Use the shared billing control and aligned plan columns as a reference for clear desktop comparison, while using only approved FibreHood prices and billing terms. State the price cadence, make the switch keyboard and screen-reader accessible, and keep the price update understandable without motion. The emphasized plan must reflect an approved commercial recommendation. Enterprise can use a contact path if that matches approved sales requirements.

This is a familiar three-card layout, not a novel composition. Its value here is a practical interaction pattern. Mobile behavior is described as mobile-first but was not verified in this desktop pass.
