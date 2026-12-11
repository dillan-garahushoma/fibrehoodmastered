# 21st.dev Navigation and Conversion Components — desktop

## Immersive Full Screen Navigation

- Detail: https://21st.dev/@hyperiux/components/immersive-full-screen-nav
- Preview: https://cdn.21st.dev/hyperiux/immersive-full-screen-nav/default/bundle.1789537775669-bc4f0b35-3480-4b0e-9a81-11800f0e6e3d.html
- The closed state has a compact wordmark and menu button. Opening it reveals a full-viewport charcoal overlay with a studio intro, large Work/Studio/Journal/Contact links, two project images, social links and a fixed location label.
- Observed state changes: menu button `aria-expanded` moved false→true; navigation `aria-hidden` moved true→false. Marketplace description says the panel opens via clip-path with staggered reveals and a focus trap; transition timing and focus cycling were not independently verified. All destination links in the sample point to `#`.
- Source is account-gated and no complete license label was visible in the inspected detail. No code, imagery or copy copied. Use as a reference for clear menu state and full-screen hierarchy, not as a recommended FibreHood navigation treatment.

## CTA Section with Noise Shader

- Detail: https://21st.dev/@shadcnui-blocks/components/cta-06
- Preview: https://cdn.21st.dev/shadcnui-blocks/cta-06/default/bundle.1789778137741-69ef9205-a5a2-4b90-bcc2-573a00dec8ee.html
- A centered content panel sits on a pale abstract shader background with one headline, supporting copy and two adjacent actions (“Get Started” and “View Components”). The actions are native buttons. The effect is implemented on a canvas and rendered subtly in the captured frame.
- Marketplace lists MIT, but the full source and complete notice require a free account. The developer-tool copy and conversions are demo content; no code or assets copied. Dependency list includes `next-themes`, `lucide-react`, and `@paper-design/shaders-react`.

## Call To Action

- Detail: https://21st.dev/@meschacirung/components/call-to-action
- Preview: https://cdn.21st.dev/larsen66/call-to-action/default/bundle.1753821470052.html
- A sparse centered CTA uses a short heading, one sentence and paired Get Started/Book Demo links on a white desktop canvas. Both sample links point to `/`, and the supporting text is Latin placeholder copy.
- The listing identifies Méschac Irung/Tailark and shows a Next dependency; source is account-gated. The preview URL is published under `larsen66`; no license label was visible. No code or content copied.

## Expanding Arrow Button

- Detail: https://21st.dev/@starc007/components/expanding-arrow-button
- Preview: https://cdn.21st.dev/starc007/expanding-arrow-button/default/bundle.1790061845811-23b1926f-d08e-4235-bd7d-7c692f090389.html
- The button is a native `type="button"` with a visible focus ring and a dotted-chevron accent tile. Hover and keyboard focus both expand the lime tile into a row of arrows; in both active states the visible “Book a demo” label fades to opacity 0, so the demo leaves its button visually unlabeled while active.
- Marketplace lists MIT and Motion. The linked public registry contains the component plus shared easing tokens and hover-capability hook; its bundle shows a `useReducedMotion` branch. A complete license notice was not located, so no source was acquired. Avoid this active label treatment unless the action text stays visible.

## Book A Call Button

- Detail: https://21st.dev/@abushaidislam7/components/book-a-call-button
- Preview: https://cdn.21st.dev/abushaidislam7/book-a-call-button/default/bundle.1794727513683-94991832-cf67-4494-95b7-cf3baab76335.html
- The dark pill shifts from “BOOK A CALL” into an avatar and “YOU” paired with “Let’s talk!” on hover. It remains a native button with an accessible label; no scheduling destination or action is wired in the preview.
- Marketplace lists MIT and Framer Motion, but the implementation is account-gated and the full notice was not independently reviewed. The avatar is a geometric placeholder, not a person. No code or content copied.

## Floating Nav

- Detail: https://21st.dev/@ruixen.ui/components/floating-nav
- Preview: https://cdn.21st.dev/ruixen.ui/floating-nav/default/bundle.1755844780227.html?theme=light
- A compact floating bottom bar shows seven icon-and-label buttons inside a rounded white capsule. Clicking Search moved the pill indicator from Home to Search. The preview does not set `aria-current` or `aria-pressed` to expose which item is active.
- Detail describes responsive icon-only behavior on small screens and a Motion indicator; only desktop was studied here. Dependencies include lucide-react and framer-motion. No license label was visible, and no code was copied.
