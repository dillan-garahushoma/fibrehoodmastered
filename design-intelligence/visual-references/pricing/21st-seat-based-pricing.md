# 21st.dev: Seat-Based Pricing Slider

- Detail: https://21st.dev/@diarmuradi/components/pricing-5
- Preview source JSON: https://diarmuradi.com/r/pricing-5.json
- Preview bundle: https://cdn.21st.dev/diarmuradi/pricing-5/default/bundle.1789972871225-e7016df9-d577-4263-9e6d-dde494b503da.html
- Desktop evidence: `21st-seat-slider-desktop.png` in the private session visualization folder.

## Composition and interaction

This replaces a plan grid with one centered offer. A team-size slider changes the displayed tier and per-seat price, with labeled anchors at 1, 10, and 50 seats. At 10 seats, the preview showed the Growth tier at $59 per month ($5.90 per seat); moving the keyboard slider one step to 11 kept the tier total at $59 and recalculated the unit figure to $5.36. The card pairs the cost with one trial CTA and a two-column feature list.

The exposed registry JSON was inspected. It implements Starter/Growth/Scale/Studio thresholds, a labeled slider, and a price digit transition. `useReducedMotion()` disables the entrance animation for reduced-motion users. Dependencies include Motion and lucide-react, plus registry dependencies for Badge, Separator, Slider, and FancyButton.

## Reuse and FibreHood fit

The component detail showed no license field. The linked JSON exposes source but does not grant rights. No code was copied. Treat as pattern reference only unless the author supplies a clear license.

This pattern fits a service whose approved price genuinely scales with seats/devices or another user-controlled quantity. It does not fit fixed fibre plans if the slider would imply custom pricing that FibreHood does not offer. For any adaptation, announce updated price and tier to assistive technology, test arrow-key controls, show tier thresholds clearly, and verify arithmetic across boundaries.
