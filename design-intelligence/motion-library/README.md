# Motion and Interaction Library

Record each motion technique with a live observation, source status, license, implementation behavior, reduced-motion/accessibility review, and FibreHood use/reject guidance.

## Border Beam — Magic UI

- Reference: https://magicui.design/docs/components/border-beam
- Implementation: [acquired MIT source](../component-library/magicui/border-beam.tsx)
- Observation: a narrow colored gradient highlight follows the border of a login card. It is visible but secondary to the form contents.
- Source behavior: continuous linear loop around the border, 6-second default duration; configurable direction, size, color, start offset, delay and transition.
- Reduced motion: source has no reduced-motion branch. Needs a static border or disabled animation under `prefers-reduced-motion` before adoption.
- FibreHood fit: optional restrained accent on one high-value selection/action. Avoid applying to all plan cards or using it to communicate active/error state.
- Status: docs demo and source inspected; source acquired with MIT notice; not locally rendered or validated.

## Marquee — Magic UI

- Reference: https://magicui.design/docs/components/marquee
- Implementation: [acquired MIT source](../component-library/magicui/marquee.tsx)
- Observation: two horizontally moving rows of testimonial cards with fading edges. Text and circular avatar colors repeat; the visual movement draws sustained attention.
- Source behavior: horizontal/vertical CSS animation, 40 s duration token, four repeats by default, optional reverse and pause-on-hover.
- Reduced motion: source adds `motion-reduce:animate-none`; verify the project Tailwind build generates this utility. Hover pause is off by default; set it on where a marquee is used, and assess keyboard pause too.
- FibreHood fit: only use for approved testimonials or partner logos. Current partner marks are placeholders, so the page content is not ready for this motion.
- Status: docs demo and source inspected; acquired under MIT; not locally rendered, and required CSS keyframes are not yet verified.

## Animated Beam — Magic UI

- Reference: https://magicui.design/docs/components/animated-beam
- Implementation: [acquired MIT source](../component-library/magicui/animated-beam.tsx)
- Observation: a central service node connects to six surrounding app nodes with light gray arcs; color gradients move along the arcs.
- Source behavior: a quadratic SVG path is computed from endpoint rectangles, observed when its container resizes, then a gradient animates along it. Default 5 s duration and infinite repeat.
- Reduced motion: no reduced-motion branch in the source. Prefer static connections by default; avoid implying live network state or coverage through decorative animation.
- FibreHood fit: an explanatory diagram could show verified relationships between provider, local network, and customer. Do not use on the coverage map as a substitute for actual rollout data.
- Status: demo and source inspected at desktop width; acquired under MIT; not rendered, keyboard-checked, or tested for mobile/resize changes.

## Shimmer Button — Magic UI

- Reference: https://magicui.design/docs/components/shimmer-button
- Implementation: [acquired MIT source](../component-library/magicui/shimmer-button.tsx)
- Observation: a black button with a narrow moving light around its perimeter and a soft interior shadow. The accent remains subordinate to the label, but the continuous movement pulls the eye.
- Source behavior: CSS conic-gradient spark rotates on a 3-second default cycle; hover and active states alter the inset shadow.
- Reduced motion: `motion-reduce:hidden` hides the spark container. Verify Tailwind output and ensure the remaining static CTA is still distinct.
- FibreHood fit: an always-on glint is likely too attention-seeking for every conversion action. Consider one purposeful use only, retain client colors and focus styling, or keep the static button.
- Status: desktop demo and source inspected; acquired under MIT; not locally rendered or tested.

## Number Ticker — Magic UI (investigated, not acquired)

- Reference: https://magicui.design/docs/components/number-ticker
- Source inspected: https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/number-ticker.tsx
- Observation: the preview counts from a start value to 100 when it enters view. The final value is large, tabular and centered in a quiet panel.
- Source behavior: `useInView` triggers once; a spring increments or decrements the value and formats it using `Intl.NumberFormat("en-US")`. Uses `motion/react` and `cn`.
- Reduced motion: no reduced-motion handling in the source.
- FibreHood fit: motion can emphasize a single client-approved coverage or impact figure, but may make a static metric look live or provisional. Avoid fabricated rollout, uptime, household or speed numbers. Keep the final value visible without animation.
- Status: demo and source inspected at desktop width; not acquired or locally rendered.

## Blur Fade — Magic UI

- Reference: https://magicui.design/docs/components/blur-fade
- Implementation: [acquired MIT source](../component-library/magicui/blur-fade.tsx)
- Observation: a masonry image example combines staggered, scroll-triggered entrance with column rhythm and images of varying aspect ratio. The page screenshot is captured after the demo settled, so animation timing/appearance is supported by the docs and source rather than a recorded transition.
- Source behavior: Motion `motion.div` variants animate opacity, blur, and a small directional offset; `useInView` runs once when enabled. The demo staggers item delay by 50 ms from a 250 ms base. Default duration 0.4 s, blur 6 px, offset 6 px.
- Reduced motion: source has no `useReducedMotion` branch. Add a reduced-motion adaptation before adoption, and keep meaningful content visible without entrance animation.
- FibreHood fit: can ease in a curated photo sequence or decorative illustration, but avoid wrapping every text block or price element; repeated blur entrances slow information scanning and can affect perceived sharpness.
- Status: desktop docs demo and official source inspected; acquired under the existing MIT notice; not locally rendered or tested.

## Text Animate — Magic UI (investigated, not acquired)

- Reference: https://magicui.design/docs/components/text-animate
- Source inspected: https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/text-animate.tsx
- Observation: docs show distinct blur-by-character, slide-by-word, scale-by-text, fade-by-line, and slide-by-character treatments, plus delay/duration/custom-variant examples. The restart controls were clicked. The component supports splitting by whole text, word, character or line.
- Source behavior: Motion variants are staggered across text segments, with `cn` for classes. An `accessible` option (documented default true) preserves a screen-reader label and hides animated fragments from AT.
- Reduced motion: neither the source nor the inspected docs provide a reduced-motion branch. Do not use it for essential headings unless that support is added and verified; preserve a static accessible text alternative.
- FibreHood fit: at most one short decorative phrase, if it adds meaning. Character-by-character reveals can delay comprehension and make longer marketing copy difficult to scan.
- Status: desktop examples, restart controls and source inspected; not acquired due complexity and missing reduced-motion support; not locally rendered.

## Scroll Progress — Magic UI

- Reference: https://magicui.design/docs/components/scroll-progress
- Implementation: [acquired MIT source](../component-library/magicui/scroll-progress.tsx)
- Observation: the docs preview explains that the progress indicator sits below a page navbar. The embedded preview did not visibly show the strip, so its placement was verified from the source, not the captured demo.
- Source behavior: `useScroll()` returns `scrollYProgress`, bound to `scaleX` on a fixed 1 px full-width gradient at the top of the viewport. Requires Motion and the `cn` helper.
- Reduced motion/accessibility: no explicit reduced-motion treatment or accessible label. Treat the visual strip as decorative (`aria-hidden`) and do not use it as the only navigation/orientation cue. Consider a static indicator for reduced motion.
- FibreHood fit: optional on a long community/story page if it helps show reading position; pair with clear section headings and navigable anchors. It adds little value to short pricing or contact pages.
- Status: source and docs inspected at desktop; acquired under MIT; not locally rendered or tested.
