# Component Library

Acquired source code is stored with its original license notice. Each entry distinguishes inspected source from locally rendered/validated code.

| Component | Source/license | Source inspected | Acquired | Locally rendered | Current assessment |
|---|---|---:|---:|---:|---|
| [Magic UI Border Beam](magicui/border-beam.tsx) | [Official source](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/border-beam.tsx); [MIT License](https://github.com/magicuidesign/magicui/blob/main/LICENSE.md) | Yes | Yes | No | Adapt only for a clear, low-priority accent after reduced-motion support and dependency compatibility are addressed. |
| [Magic UI Marquee](magicui/marquee.tsx) | [Official source](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/marquee.tsx); same MIT notice | Yes | Yes | No | Optional hover pause and reduced-motion utility exist; needs marquee keyframes and client-approved repeatable content. |
| [Magic UI Animated Beam](magicui/animated-beam.tsx) | [Official source](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/animated-beam.tsx); same MIT notice | Yes | Yes | No | Could illustrate known node relationships, but is continuous motion and depends on measured DOM geometry. |
| [Magic UI Shimmer Button](magicui/shimmer-button.tsx) | [Official source](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/shimmer-button.tsx); same MIT notice | Yes | Yes | No | Native button semantics and reduced-motion hiding exist; continuous shimmer may overstate a primary CTA. |
| [Magic UI Blur Fade](magicui/blur-fade.tsx) | [Official source](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/blur-fade.tsx); same MIT notice | Yes | Yes | No | Scroll-triggered opacity/blur/offset entrance; source has no reduced-motion branch and needs Motion. |
| [Magic UI Scroll Progress](magicui/scroll-progress.tsx) | [Official source](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/scroll-progress.tsx); same MIT notice | Yes | Yes | No | Fixed 1 px gradient follows page scroll. Treat as decorative and add reduced-motion/accessibility handling before adoption. |
| [Magic UI Text Animate](magicui/text-animate.tsx) | [Official source](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/text-animate.tsx); repository MIT | Yes | Yes | No | Splits text into lines, words, characters or whole text and supports several animation variants; large implementation has no reduced-motion hook and uses `cn`. |
| [Magic UI Number Ticker](magicui/number-ticker.tsx) | [Official source](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/number-ticker.tsx); repository MIT | Yes | Yes | No | Animates once on entering view; source has no reduced-motion branch and needs approval for any displayed metric. |
| [Magic UI Dotted Map](magicui/dotted-map.tsx) | [Official source](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/dotted-map.tsx); repository MIT | Yes | Yes | No | SVG dots/markers require `svg-dotted-map`; use only with verified location data and add reduced-motion treatment for pulse. |
| [Magic UI Hero Video Dialog](magicui/hero-video-dialog.tsx) | [Official source](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/hero-video-dialog.tsx); repository MIT | Yes | Yes | No | Native video-launch button, animated iframe dialog and Escape handling; close button lacks a clear accessible label and no focus trap/reduced-motion branch was found. |
| [Magic UI Animated List](magicui/animated-list.tsx) | [Official source](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/animated-list.tsx); repository MIT | Yes | Yes | No | Sequentially reveals supplied children with Motion; no reduced-motion option and no live-region semantics. |
| [Magic UI Ripple Button](magicui/ripple-button.tsx) | [Official source](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/ripple-button.tsx); repository MIT | Yes | Yes | No | Native button with pointer-location ripple and custom Tailwind keyframe; no reduced-motion branch and no default `type="button"`. |
| [Magic UI Animated Circular Progress Bar](magicui/animated-circular-progress-bar.tsx) | [Official source](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/animated-circular-progress-bar.tsx); repository MIT | Yes | Yes | No | SVG percentage gauge with CSS transition utilities, but no progressbar semantics, accessible value or reduced-motion handling. |
| [Magic UI Progressive Blur](magicui/progressive-blur.tsx) | [Official source](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/progressive-blur.tsx); repository MIT | Yes | Yes | No | Layered `backdrop-filter`/mask edge treatment; decorative only, browser support and contrast need checking. |
| [MicroKit Magnetic Fill Button](21st-dev/magnetic-fill-button.tsx) | [MicroKit component](https://microkit.co/components/magnetic-fill-button); [MIT license](https://github.com/henriquegpb/microkit/blob/main/LICENSE) | Yes | Yes | No | Small pointer-driven translation and bottom-up fill. Needs explicit `type` when used in forms and compatibility checks for `light-dark()` and Tailwind arbitrary utilities. |

See [21st.dev component notes](21st-dev/README.md) for the acquired source and license notice.

Additional desktop-only component investigations are recorded in the [21st.dev signup note](21st-dev/signup-tailark.md) and [feature component studies](21st-dev/feature-components.md). These are pattern references only; their source was not acquired.

## Magic UI Border Beam

- License: MIT, confirmed in the official repository `LICENSE.md`; the included license file retains the copyright and permission notice.
- Dependencies: React client component, `motion` package (`motion/react` import), Magic UI's `cn` class helper, and Tailwind CSS v4 utility syntax used by the source.
- Behavior: a gradient beam travels continuously around its containing border. Source defaults: 50 px beam, 6 s duration, infinite linear repeat, orange-to-violet gradient, 1 px border. Size, duration, delay, color, direction, offset and border width are configurable.
- Accessibility/performance: this implementation has no reduced-motion handling. It is pointer-events-free but decorative; do not rely on it to communicate selection or status. Continuous motion can distract and should be removed or paused for reduced-motion users before adoption.
- Compatibility: the target repository is empty, so dependency and Tailwind versions have not been checked. The `@/lib/utils` alias is not present here.
- Verification: docs demo was visually inspected at desktop width and the source file was inspected. The source is acquired but not adapted, compiled, functionally tested, or locally rendered.

## Magic UI Marquee

- License: MIT; uses the same official Magic UI notice in this folder.
- Dependencies: React and Magic UI's `cn` utility. Tailwind CSS v4 class syntax and the project's `animate-marquee` / `animate-marquee-vertical` keyframes are required; the target repo has no verified Tailwind setup.
- Behavior: repeats child content four times by default to create a seamless horizontal or vertical loop. Reverse direction is optional. The example preview shows two rows of testimonial cards under a fading edge mask.
- Accessibility: `pauseOnHover` is optional and defaults to false. Source includes Tailwind's `motion-reduce:animate-none` class, which provides a reduced-motion stop when the project's Tailwind build supports it. The component itself does not add pause-on-focus behavior.
- FibreHood fit: use only with approved, truly repeatable items such as partner logos or testimonials, and provide a visible pause or reduced-motion fallback. Current mockup partner marks are placeholders, so no content is ready for this pattern.
- Verification: docs demo and source inspected at desktop size; source acquired with MIT notice; keyframes/dependencies unverified in this repo; not locally rendered or tested.

## Magic UI Animated Beam

- License: MIT; uses the same official Magic UI notice in this folder.
- Dependencies: React client component, `motion/react`, Magic UI's `cn` utility, SVG, `ResizeObserver`, and refs to a container plus both endpoint elements.
- Behavior: measures the endpoints, creates a quadratic SVG path, then sweeps a gradient along it. Default duration is 5 seconds with infinite repeat, gray path, low-opacity base stroke and orange/violet animated gradient. Curvature, direction, offsets, colors, delay, and repeat are configurable.
- Accessibility: the animation is continuous and source contains no reduced-motion branch. Decorative paths are pointer-events-free; they should not be the only evidence of a route or status.
- FibreHood fit: a small static or optional animated illustration could connect service nodes in an approved explanatory diagram. Do not imply geographic coverage, outage, routing or capacity from decorative edges. Prefer static lines by default and honor reduced-motion preferences.
- Verification: desktop integration demo and source inspected; source acquired under MIT; no local render, keyboard test, or resize behavior check.

## Magic UI Shimmer Button

- License: MIT; uses the same official Magic UI notice in this folder.
- Dependencies: React, Magic UI's `cn` utility, Tailwind CSS v4 utilities, and the project's `animate-shimmer-slide` / `animate-spin-around` keyframes.
- Behavior: native `<button>` with a conic-gradient spark rotating around its perimeter; 3-second default shimmer duration. Hover and active states deepen the inset highlight.
- Accessibility: reduced-motion styling hides the spark container while leaving the button visible. Confirm the project's Tailwind variant works and the static button remains visually clear.
- FibreHood fit: keep the action recognizable as an ordinary button first. A perpetual glint on every signup or plan action adds noise; use sparingly or omit it. Respect brand colors and retain visible focus.
- Verification: desktop demo and source inspected; source acquired under MIT; local keyframes and focus behavior not tested, and component not locally rendered.

## Magic UI Number Ticker

- License: MIT; the complete shared notice is in `magicui/LICENSE.md`.
- Dependencies: React, Motion (`motion/react`), and the Magic UI `cn` helper.
- Behavior: observes a span once as it enters view, then springs from a start value to the target (or down in reverse) after an optional delay. Supports decimal places and uses `Intl.NumberFormat("en-US")`.
- Accessibility and adoption: no reduced-motion branch. A number’s rendered text is changed imperatively by a Motion listener; use only for approved, meaningful figures and keep the final value available if animation is disabled. Do not use to manufacture proof or growth claims.
- Verification: official source inspected in Edge and acquired verbatim under the shared MIT license. The target project still has no verified `motion` dependency or `cn` utility; not locally rendered or tested.

## Magic UI Text Animate

- License: MIT; the repository license notice is included in `magicui/LICENSE.md`.
- Dependencies: React, Motion (`motion/react`) and the Magic UI `cn` helper.
- Behavior: supports whole-text, line, word and character splitting, with fade, blur, slide and scale variants plus configurable delay, duration and stagger.
- Accessibility/adoption: defaults to an accessible mode that provides an `aria-label`, hides animated fragments from assistive technology and includes a screen-reader-only full string. No reduced-motion branch is present; add one or avoid the entrance animation when the preference is reduce.
- FibreHood fit: reserve for a short approved heading or editorial reveal. Avoid animating prices, coverage results, service claims or large paragraphs where delayed reading harms clarity.
- Verification: official raw source inspected in desktop Edge and acquired verbatim under the shared MIT license. Motion and `cn` are not verified in the empty target repo; not locally rendered or tested.

## Additional Magic UI sources

All six sources below are verbatim copies from Magic UI’s official registry under its MIT license; the shared notice remains in `magicui/LICENSE.md`. None is locally rendered or tested.

### Dotted Map

- Uses React, `svg-dotted-map` and `cn` to create an SVG dot map with optional markers, overlays and SVG pulse animation. Defaults to 5,000 map samples.
- It has no built-in reduced-motion behavior or map-data verification. Treat it as decoration unless marker locations come from an approved coverage dataset; do not imply coverage or service availability with sample map data.

### Hero Video Dialog

- Uses React state, Motion, `lucide-react` and `cn`. A thumbnail button opens an iframe in an animated overlay; the source handles Escape and supports eight entrance/exit styles.
- The trigger has an accessible label, image has alt text and iframe has a title. The icon-only close control lacks an accessible name in this version; no focus trap or reduced-motion branch is present. A production adaptation should fix those gaps and use a trusted, privacy-reviewed video host.

### Animated List

- Uses React, Motion and `cn`. It progressively appends child items on a configurable delay and animates each with scale/opacity and spring motion; it stops after showing all children.
- No reduced-motion or live-region behavior is supplied. Use only for noncritical explanatory content; do not auto-announce or delay plan/coverage facts.

### Ripple Button

- Uses a native button, React state and `cn`; each pointer click adds a timed ripple at the click location. Defaults to a 600 ms duration.
- The source does not set `type="button"`, and no reduced-motion branch exists. Ensure it does not unexpectedly submit a form; keep the ripple subtle and retain normal focus/pressed states.

### Animated Circular Progress Bar

- Renders a circular SVG gauge from `min`, `max` and `value`, with a percentage number and CSS-based entrance/transition utilities; only `cn` is imported.
- The number is not exposed as a semantic progressbar/value and there is no reduced-motion branch. Do not use as an operational coverage metric unless the value is accurate; add accessible semantics and final-value fallback first.

### Progressive Blur

- Uses React and `cn` to stack CSS `backdrop-filter` and mask layers at a scroll container’s top, bottom or both edges. It does not rely on an animation library.
- This visual fade does not communicate that content is hidden or complete. Check mask/backdrop support, contrast and text readability; keep controls and important information outside blurred regions.
