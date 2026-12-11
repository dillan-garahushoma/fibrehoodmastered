# 21st.dev: Insurance Agency Hero

- Detail: https://21st.dev/@wrapcoders/components/insurance-agency-hero
- Standalone preview: https://cdn.21st.dev/wrapcoders/insurance-agency-hero/default/bundle.1795706438461-8c6177a3-fd87-4667-a5c1-cf928ee66ccf.html
- Desktop captures: `21st-insurance-hero-full-desktop.png` (initial hero) and `21st-insurance-bundle-desktop.png` (bundle state), saved outside the repository in the private visualization folder.

## Composition and interaction

At 1440 × 1000, a centered floating navbar sits above a full-bleed darkened home photograph. A large centered headline and one-line promise lead into a white dwelling-coverage badge. The bottom of the photograph carries a compact family-count/social-proof block at left and a horizontally layered insurance-category dock at right. Home is the primary card; Auto, Boat and Life sit as image-backed secondary tabs; a gold “Bundle all 8” action is the final stop. The warm yellow accent appears in the headline punctuation, coverage marker, active price action and bundle offer.

Selecting Auto updated the foreground card from Home / Travelers / $89 to Auto / Progressive / $74. Selecting “Bundle all 8” replaced the hero view with a summary showing $387/month, $68/month savings, an eight-policy bundle and a single “Get your bundled quote” action. “Back to Hero” was available in the bundle view. This makes a single hero control change both the represented product and the buying task.

## Critique and reuse

The large photo gives the service a concrete setting, and the foreground offer dock turns the hero into a small product-selection surface. The price, carrier and category state update together, making the action legible. The mobile menu control exists in the preview; responsive behavior was not tested.

Risks: text and controls overlay a busy, darkened photo; contrast should be checked across image crops. The family count, carrier prices, coverage amount, savings and customer imagery are demo content, not substantiated claims. Secondary image tabs may have small targets at narrow widths. Keep a real single-action quote path even if the interaction is removed.

21st.dev lists an MIT license, but the complete component source and license notice were not independently inspected; the marketplace says its implementation source comes with a free account. No code or imagery was copied. Treat as a visual/interaction reference until the source, license notice and attribution conditions are reviewed.

For FibreHood, borrow the pairing of a place-based image with an interactive service selector only if it helps people choose between real home/business connection offers. Use original local photography, approved package terms, and an actual coverage signal. Do not present a marketing selector as a live availability check.
