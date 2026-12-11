# Coverage — Design Opportunities

## Client reference
Client coverage mockup (reviewed locally; source image retained outside this repository). It combines an address input and “Check coverage” action, Harare city selector, two-layer map legend (FTTH rollout areas / Network coverage), named rollout areas and status markers, “Harare · indicative” note, rollout cards, and a community interest path. The interest form distinguishes Home, Business and Complex / estate, includes WhatsApp-forward sharing, suburb/building and address fields, explicit contact consent, and allows interest even outside a shaded area.

## Creative opportunity
Make the address answer the clear first task, followed by a map that explains what service status means. Provide equivalent text results and a route to check another city. Separate “currently serviceable,” “near build,” and “interest gathering” only when the operator supplies those states and definitions. The map’s yellow/blue visual key should be reinforced with labels and accessible status text.

## Apply research
- Walton’s numbered chapter signposting suggests plain, named coverage steps; keep this interface task-oriented rather than narrative.
- Mixpanel’s trust cue should translate here into a short, accurate explanation of how an address check works and what happens to the submitted details.

## Truth / accessibility guardrails
Map coverage, markers, named areas, dates and “indicative” language need operator verification. Do not imply availability from a broad shaded area when exact address eligibility is required. Ensure the address input is keyboard-operable; communicate results in text; support a low-bandwidth fallback; explain the interest form’s purpose and consent. No third-party map provider or technical implementation selected.

## Status
Static mockup visually inspected; no live map, address search or form behavior tested. Mobile/reduced-data layout unverified.
