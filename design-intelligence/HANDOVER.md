# FibreHood Mastered — Creative Research Handover

**Prepared:** 11 December 2026  
**Purpose:** hand the acquired design intelligence to the Creative Director and Frontend Architect. This is a research package, not approval to implement any third-party design or the production website.

## Research coverage

### Resources explored

| Resource | Work completed | Status / limitation |
|---|---|---|
| [Godly / Recent](https://godly.website) | Godly redirected to Recent Design Inspiration; inspected the Hours Plans Hero post. | One individual reference; far short of the eight-site target. The X post is attribution only, not a reuse license. |
| [Awwwards](https://www.awwwards.com/websites/) | Opened eight project details and followed their live sites where available: Where Opportunity Takes Root, Monet 100, Continuance, Monument, Premotio, PDA Architecture, Casa Momo and Polpharma Biologics. | Eight-project target reached. Live interactions are recorded per page; not every animation listed by Awwwards was verified. |
| [Land-book](https://land-book.com/) | Opened the pricing collection and Mixpanel pricing project detail. | One reference; the original Mixpanel pricing page timed out. |
| [Lapa Ninja](https://www.lapa.ninja) | Explored the pricing collection and five live examples: Kite, Strawberry Browser, fal, Steel and Stripe. Inspected pricing, navigation and selection behavior on the original sites. | Five references reached. The pricing-search route encountered a Cloudflare block; the accessible collection and original sites supplied the studies. |
| [21st.dev Community Components](https://21st.dev/community/components) | Inspected 26 individual component previews/details across pricing, feature, navigation, CTA, form, FAQ and footer patterns. | Component target of 35 is met when combined with Magic UI and MicroKit. Most entries did not expose complete source or licensing terms; none of those sources were copied. |
| [Magic UI](https://magicui.design/docs/components) | Inspected the official catalog, desktop docs/demos and official raw source for 14 components. | Fourteen sources acquired under the repository MIT notice; see the catalogue below. |
| [MicroKit](https://microkit.co/components/magnetic-fill-button) | Inspected Magnetic Fill Button and its GitHub license. | One MIT source acquired with its complete notice. |

The user asked to skip Liquid and ZOL; neither is included in the research. Mobbin and Dribbble were not explored. No browser work remains active.

### Individual website references

The library contains **15 distinct references** and **13 live original sites**:

- **Recent/Godly:** Hours Plans Hero.
- **Awwwards:** Where Opportunity Takes Root; Monet 100; Continuance; Monument; Premotio; PDA Architecture; Casa Momo; Polpharma Biologics.
- **Land-book:** Mixpanel Pricing.
- **Lapa Ninja:** Kite; Strawberry Browser; fal; Steel; Stripe.

See the [site notes](visual-references/sites/), [pricing notes](visual-references/pricing/), [hero notes](visual-references/heroes/) and `source-registry.json` for direct URLs, captures, observed states and reuse decisions.

### 21st.dev component investigations

The 26 evaluated previews were: Pricing; Seat-Based Pricing Slider; Split Hero Pricing; Toggleable Add-on Pricing; Insurance Agency Hero; Quote Crossfade; Contact Form; Tailark Sign-up Card; Split Panel Image-Synced FAQ/Features; Features With Panel; Dot Matrix Feature Accordion; Feature Modern; Feature Sections; Lamp Switch Feature; Animated Feature Card; Feature Accordion Section; Sticky Scroll Cards; Bento Features; Interactive Image Accordion; Immersive Full Screen Navigation; CTA Section with Noise Shader; Call To Action; Floating Nav; Footer; Expanding Arrow Button; and Book A Call Button.

The [feature studies](component-library/21st-dev/feature-components.md), [navigation studies](component-library/21st-dev/navigation-components.md), [footer studies](component-library/21st-dev/footer-components.md), and [pricing studies](visual-references/pricing/21st-pricing.md) retain interaction and licensing caveats. Source was not acquired for these 26 items. MicroKit Magnetic Fill is separately counted and acquired under MIT.

## Creative intelligence

### Composition and typography

- Give the first frame one clear idea and one focal object. The Walton story uses documentary imagery behind a headline; Monet 100 centers its exhibit entry; Casa Momo uses interior film and oversized wordmarks. Translate the principle with original FibreHood neighborhood, installation or equipment imagery.
- Oversized type works when it belongs to a distinct visual system. Monument layers condensed type over moving film and fixed rails; Premotio uses a large preset list in open white space; Polpharma uses centered serif claims on teal. FibreHood should preserve its navy/yellow/white brand and keep practical copy readable.
- Let layout and image crop create hierarchy before adding containers. PDA Architecture uses a full-bleed city view and project photographs; Casa Momo moves from an atmosphere-led hero into a factual apartment catalogue. Avoid turning every FibreHood section into the same card grid.
- A long editorial page still needs visible wayfinding and ordinary navigation. Monument’s persistent edge rail and PDA’s full-screen menu are memorable; plans and coverage must remain easy to reach without entering an immersive interaction.

### Pricing and Service Plans

Ten distinct pricing investigations were recorded: Mixpanel, Kite, fal, Steel, Stripe standard pricing, Stripe custom pricing, and four 21st.dev treatments (annual-toggle tiers, a seat slider, split-hero pricing and toggleable add-ons). The strongest transferable ideas are:

- Put plan differences, recurring price and billing period in a clear scan path. Kite’s billing control visibly changes the price; Stripe aligns product rows with prices and gives custom pricing a separate route.
- Choose plan emphasis from FibreHood’s approved commercial strategy. Steel’s three tiers and the 21st.dev layouts offer hierarchy ideas, but their sample content and prices are not FibreHood facts.
- If price depends on a quantity or selected add-on, show the control, updated total and resulting commitment together. The slider/add-on previews are interaction references only; do not reuse their code or data.
- Give residential, business and enterprise offerings their own meaningful comparison logic. Make installation, equipment, speed, term and availability clear only to the extent supported by approved client requirements.
- Do not redesign or invent commercial information during the subsequent page work. Use the approved FibreHood prices and plan copy.

The dedicated [plans application note](fibrehood-applications/plans.md) links the existing client context without copying it into this public repository.

### Sections, navigation and motion

- A story can progress from a real place, to a connectivity barrier, to a service response and an evidenced outcome. Each claim needs a visible fact or approved image.
- Use transitions to explain a state change: selected billing period, chosen add-on, open menu or reading position. Keep static content present and provide reduced-motion behavior.
- Hover is not a sufficient interaction contract. Preserve keyboard focus, touch alternatives, accessible names, and selected/expanded state. Several 21st.dev examples lacked semantic state, which is documented in their notes.
- Motion inventory includes border beam, marquee, animated SVG paths, shimmer, number count-up, pricing toggles and selectors, magnetic fill, blur fade, text reveal, scroll progress, dotted-map pulse, modal transition, sequential list reveal, ripple feedback and circular value transition. The total **17 documented techniques** is summarized in [Motion and Interaction Library](motion-library/README.md).
- “Premium” visual treatment must not imply a network capability, coverage result or performance metric that the service has not verified.

Reference-specific section and interaction observations are in [composition principles](design-systems/composition.md), [interaction principles](design-systems/interaction.md), the site notes and `research-log.md`.

## Component catalogue

All **15 acquired implementations** retain their source text and licensing notices: 14 Magic UI files under [the Magic UI MIT notice](component-library/magicui/LICENSE.md), and one MicroKit file under [its MIT notice](component-library/21st-dev/LICENSE-microkit-MIT.md). The exact source files were inspected and acquired. **None of those exact components was compiled, rendered or functionally validated locally.**

| Component / library | Official source | Local file | Dependencies | Intended behavior and possible FibreHood use | Actual validation status |
|---|---|---|---|---|---|
| Border Beam — Magic UI | [Source](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/border-beam.tsx) · MIT | [border-beam.tsx](component-library/magicui/border-beam.tsx) | React, `motion/react`, `cn`, Tailwind v4 utilities | Continuous border highlight; at most one restrained, nonessential CTA accent. | Source inspected/acquired; not rendered. No reduced-motion branch. |
| Marquee — Magic UI | [Source](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/marquee.tsx) · MIT | [marquee.tsx](component-library/magicui/marquee.tsx) | React, `cn`, Tailwind marquee keyframes | Repeated partner marks or testimonials only after approval and with pause/reduced-motion support. | Source inspected/acquired; not rendered. Requires project keyframes. |
| Animated Beam — Magic UI | [Source](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/animated-beam.tsx) · MIT | [animated-beam.tsx](component-library/magicui/animated-beam.tsx) | React, Motion, `cn`, SVG, `ResizeObserver` | Animated diagram edges between verified service nodes; static default is safer. | Source inspected/acquired; not rendered. No reduced-motion branch. |
| Shimmer Button — Magic UI | [Source](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/shimmer-button.tsx) · MIT | [shimmer-button.tsx](component-library/magicui/shimmer-button.tsx) | React, `cn`, Tailwind keyframes | CTA surface effect; use sparingly and preserve focus/contrast. | Source inspected/acquired; not rendered. Reduced-motion utility is in source; keyframes unverified. |
| Number Ticker — Magic UI | [Source](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/number-ticker.tsx) · MIT | [number-ticker.tsx](component-library/magicui/number-ticker.tsx) | React, Motion, `cn` | Count-up for one approved, meaningful figure; never invent uptime, coverage or speed claims. | Source inspected/acquired; not rendered. No reduced-motion branch. |
| Blur Fade — Magic UI | [Source](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/blur-fade.tsx) · MIT | [blur-fade.tsx](component-library/magicui/blur-fade.tsx) | React, Motion, `cn` | Restrained photo entrance; not a prerequisite for reading prices or copy. | Source inspected/acquired; not rendered. No reduced-motion branch. |
| Text Animate — Magic UI | [Source](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/text-animate.tsx) · MIT | [text-animate.tsx](component-library/magicui/text-animate.tsx) | React, Motion, `cn` | Optional short heading reveal with its screen-reader text behavior preserved. | Source inspected/acquired; not rendered. No reduced-motion branch. |
| Scroll Progress — Magic UI | [Source](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/scroll-progress.tsx) · MIT | [scroll-progress.tsx](component-library/magicui/scroll-progress.tsx) | React, Motion, `cn` | Decorative reading-position cue for a long story page, never sole wayfinding. | Source inspected/acquired; not rendered. No explicit reduced-motion/accessibility treatment. |
| Dotted Map — Magic UI | [Source](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/dotted-map.tsx) · MIT | [dotted-map.tsx](component-library/magicui/dotted-map.tsx) | React, `svg-dotted-map`, `cn` | Candidate for a map only with approved geographic/coverage data. | Source inspected/acquired; not rendered. Demo markers must not imply coverage; pulse lacks reduced-motion handling. |
| Hero Video Dialog — Magic UI | [Source](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/hero-video-dialog.tsx) · MIT | [hero-video-dialog.tsx](component-library/magicui/hero-video-dialog.tsx) | React, Motion, `lucide-react`, `cn` | Approved customer-story video only with a trusted host and real need for a dialog. | Source inspected/acquired; not rendered. Close icon lacks accessible name; focus trap/reduced-motion not provided. |
| Animated List — Magic UI | [Source](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/animated-list.tsx) · MIT | [animated-list.tsx](component-library/magicui/animated-list.tsx) | React, Motion, `cn` | Optional, noncritical list reveal. | Source inspected/acquired; not rendered. No reduced-motion/live-region behavior. |
| Ripple Button — Magic UI | [Source](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/ripple-button.tsx) · MIT | [ripple-button.tsx](component-library/magicui/ripple-button.tsx) | React, `cn`, custom Tailwind keyframe | Short click feedback on a CTA if it remains subtle. | Source inspected/acquired; not rendered. No reduced-motion branch or default button type. |
| Animated Circular Progress Bar — Magic UI | [Source](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/animated-circular-progress-bar.tsx) · MIT | [animated-circular-progress-bar.tsx](component-library/magicui/animated-circular-progress-bar.tsx) | React, `cn`, Tailwind animation utilities | Only if a real progress value exists and semantic progressbar support is added. | Source inspected/acquired; not rendered. No progress semantics or reduced-motion branch. |
| Progressive Blur — Magic UI | [Source](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/progressive-blur.tsx) · MIT | [progressive-blur.tsx](component-library/magicui/progressive-blur.tsx) | React, `cn`, CSS backdrop filters/masks | Optional decorative scroll-edge treatment; keep important content outside it. | Source inspected/acquired; not rendered. Browser support and contrast unverified. |
| Magnetic Fill Button — MicroKit | [Source](https://microkit.co/components/magnetic-fill-button) · [MIT](https://github.com/henriquegpb/microkit/blob/main/LICENSE) | [magnetic-fill-button.tsx](component-library/21st-dev/magnetic-fill-button.tsx) | React pointer events, Tailwind utilities | Optional singular CTA effect; preserve keyboard/static behavior. | Source inspected/acquired; not rendered. No keyboard equivalent for magnetic movement; explicit type/browser CSS checks needed. |

## Experiments and validation status

- [Standalone preview](experiments/standalone.html) has five **hand-built adaptations**, locally rendered at 1440 × 1000: abstract node field, native dialog, sequential list, ripple button and progressive blur. It includes reduced-motion CSS, dialog Escape/focus return, pointer and keyboard ripple behavior, and blur-panel scrolling. The marker field is intentionally not a map.
- These adaptations **are not the acquired React components** and do not change the “not rendered” status in the component catalogue. The exact-source Vite scaffold and copied MIT components live in [experiments/src](experiments/src), but the isolated `npm install` stalled before package acquisition; it was stopped at the user's closure request. No `node_modules`, lockfile or built output is present.
- The renderer's dependency manifest uses `latest` versions and is not reproducible; no dependency compatibility or performance conclusion should be inferred from it.

## Targets and gaps

| Assignment target | Actual status at closure |
|---|---|
| 30 full website references | 15 references / 13 live original sites; short by 15. |
| 10 pricing compositions | 10 investigated; target reached, with Mixpanel limited to gallery capture and the other caveats noted above. |
| 35 component investigations | 41 investigated; target reached. |
| 15 reusable implementations with verified reuse permission | 15 source files acquired under MIT (14 Magic UI, one MicroKit); target reached. |
| 12 motion/transition techniques | 17 documented; target reached. |
| 8 hero compositions and 8 section compositions | Patterns appear across the notes, but these categories were not separately counted; completion is not asserted. |
| 6 responsive investigations | 2 mobile states (Kite and fal at 390 px); short by 4. Most continued work was desktop after the user's direction. |
| 5 locally rendered experiments | Five pattern adaptations were rendered; the five exact acquired source implementations were not. |

Additional limitations: Mobbin and Dribbble were not visited; several 21st.dev source implementations were account-gated or blocked (including a source returning HTTP 402/403); the Mixpanel original timed out; not every listed Awwwards effect was verified; no accessibility audit, production compatibility check, component build or performance assessment was completed. Lapa Ninja pricing search encountered a Cloudflare block, but accessible references and original sites were still inspected. Liquid and ZOL were skipped at the user's request.

## Public repository contents and exclusions

The intended commit contains the `design-intelligence/` Markdown/JSON research, MIT-noticed source files, the local experiment source/notes, the handover and a root `.gitignore` that excludes `.playwright-cli/`. It includes no gallery screenshots, site assets, restricted client mockups, credentials, cookies or browser profile. Curated screenshots remain in the user's private Codex visualization folder, outside Git; their rights do not allow public redistribution.

The target repository was empty at closure and the configured `origin` was verified as `https://github.com/dillan-garahushoma/fibrehoodmastered.git`. A remote ref check returned no existing refs, so the requested first `main` commit does not overwrite remote work. The fibrehood-prme repository was not modified.

## Directory guide

- [README.md](README.md) — research status and navigation.
- [research-log.md](research-log.md) — chronological observations and metrics.
- [source-registry.json](source-registry.json) — source URLs, licenses and acquisition flags.
- [component-library/README.md](component-library/README.md) — component inventory and implementation notes.
- [design-systems/](design-systems/) — composition and interaction principles.
- [motion-library/README.md](motion-library/README.md) — motion patterns and adaptation guidance.
- [visual-references/](visual-references/) — pricing, hero, editorial and full-site studies.
- [fibrehood-applications/](fibrehood-applications/) — page-specific opportunities.
- [licensing/third-party-register.md](licensing/third-party-register.md) — reuse and redistribution decisions.
- [experiments/README.md](experiments/README.md) — standalone adaptations and unrendered exact-source renderer.
