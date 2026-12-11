# 21st.dev acquisitions and evaluations

## Magnetic Fill Button

- Source component: [magnetic-fill-button.tsx](magnetic-fill-button.tsx)
- Original implementation: https://microkit.co/components/magnetic-fill-button
- Marketplace listing: https://21st.dev/@henriquegpb/components/microkit-magnetic-fill-button
- GitHub license/source reference: https://github.com/henriquegpb/microkit/blob/main/LICENSE
- License: MIT; full notice preserved in [LICENSE-microkit-MIT.md](LICENSE-microkit-MIT.md). Copyright (c) 2026 Henrique Barone.
- Dependencies: React pointer events and Tailwind CSS utilities; no motion package.
- Behavior: pointer position translates the button by a fraction of cursor offset; leaving resets it. The orange fill rises from the bottom on hover and focus-visible.
- Accessibility/integration review: the focus-visible state receives the same fill, but the magnetic translation has no keyboard equivalent and has not been tested with reduced motion. The source omits `type="button"`; set the type explicitly before placing inside a form. The `light-dark()` CSS value and Tailwind arbitrary utilities need support/compile checks.
- FibreHood use: an optional singular CTA detail after project-stack compatibility checks; it should remain functional and clearly focused without the effect.
- Status: visually inspected; source inspected and acquired under verified MIT; not locally rendered or functionally tested.
