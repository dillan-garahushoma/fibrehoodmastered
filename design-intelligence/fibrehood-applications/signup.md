# Signup experience

## Product truth

Signup is a four-step register-interest request: choose a home or business package (or “Not sure yet”), enter customer details, provide the requested location, then choose a follow-up channel and consent. The existing `/api/lead` contract, validation, plan identifiers, `?plan=` preselection, contact options and UTM capture remain authoritative. A successful response means “Request received; the team will follow up”; it does not mean coverage, an order, booking or activation is confirmed.

## Rejected composition: root causes

The prior design put progress, form and a large static plan panel in three columns, then repeated a compact summary above the form on mobile. The oversized dark panel made the page feel like a dashboard and left unused space; a separate hero and optical illustration took height from the primary action. The fixed site header required compensating hero padding. Dense, long plan cards pushed the CTA below the first desktop viewport. Mobile used CSS overrides that did not preserve the summary’s relationship to the active form. The original and rejected screenshot files were not present in the repository or supplied as image attachments, so the visual baseline was the original route in Git plus the live rejected route.

## Composition directions evaluated

| Direction | Comprehension | Distinction | Interaction | Form use | Brand | Responsive | Complexity |
|---|---:|---:|---:|---:|---:|---:|---:|
| Form-led Fibrehood workspace with an artwork-led, live connection preview | 9 | 9 | 9 | 9 | 10 | 9 | 7 |
| Full-width sequential form with the profile shown only after each stage | 8 | 7 | 7 | 8 | 8 | 8 | 8 |

The approved direction is “Signal, made personal.” The form leads in a white Fibrehood workspace beside the supplied navy-and-signal-yellow artwork. The image panel begins with “Let’s build your connection”; a real plan, category, or form interaction transitions it into a live four-part request preview. A translucent yellow progress bar makes the active step visible in the artwork panel. The second direction makes the form easy to scan but delays feedback until users scroll to the end of a long plan list and does less to communicate a connection being assembled.

## Applied research and implementation choices

- Composition and interaction guidance informed the single hierarchy, explicit stage state, progressive disclosure and concise status feedback.
- Tailark's signup reference and the 21st.dev contact form informed clear field grouping, legible labels and familiar form controls; no layout or code was copied.
- Stripe and Kite pricing references informed showing the catalogue's approved package price and terms beside the selection, with no invented commercial claims.
- The Magic UI implementations were inspected. Animated List advances on a timer; Animated Beam needs refs and measures geometry; Blur Fade relies on the `motion/react` API; Circular Progress is a continuously animated numeric gauge; Ripple Button manages transient pointer state. Those effects add motion or dependencies that do not clarify this request. The app's existing `framer-motion` step transition and small CSS selection/status transitions were kept instead. Reduced-motion handling remains in place.
- Third-party examples remain references only, consistent with the licensing register; no acquired component source or imagery was embedded.

The connection preview projects selected plan, form values, step and follow-up preference. It remains an intro before meaningful interaction, then updates its four checkpoints as input changes and retains prior values across Back. It marks an entered address as pending a coverage check and never describes user-entered information as Fibrehood-confirmed. At tablet and phone widths the artwork becomes a compact top panel above the form; the same preview and progress remain visible without sticky overlap or horizontal overflow. Reduced-motion preferences remove the authored transitions. Fields retain autocomplete hints; Google/Apple sign-in is not shown because the repository has no customer identity provider integration or configuration, and provider authentication is not simulated.

## Approved implementation verification (2026-12-12)

The supplied `signup-signal.png` is the art-panel background. Playwright inspected the actual `/signup` route at 1440×900, 1024×768, 390×844 and 360×800. A plan choice transitioned the intro to “A clearer picture,” the selected plan appeared in the preview, and entering “Amina” updated the details checkpoint. At all four widths, the document width matched the viewport. Screenshots were visually reviewed at desktop, tablet and mobile sizes after a responsive stacking fix. Browser review did not submit a lead or invoke identity providers. `npm run build` and focused ESLint for `SignupExperience.jsx` completed successfully; the build reports the existing large main bundle advisory. Full-project lint still reports three unused imports in unrelated contact and coverage files.

## Verification record

The local Vite preview is `http://127.0.0.1:5175/signup`. The route was reviewed at 1440×900, 1280×800, 1024×768, 768×1024, 390×844 and 360×800. The compact mobile profile was observed while scrolling through the details and address stages. Synthetic values confirmed live name and location reflection, contact preference updates, client-side phone validation, and Back navigation retaining the address and selected contact. No lead was submitted during browser review.

`npm test` runs Node's built-in test runner because the repository previously had no test script or installed Vitest/Jest/Testing Library. Focused tests cover profile projection, the pending-location state and retained values when navigating backwards. The app's build, lint and typecheck remain separate verification commands.

An independent design reviewer scored hierarchy, composition, interaction, brand and mobile at 8–9/10; typography and accessibility scored 7/10. The reviewer observed plan metadata below 10px on phones and a broad live region that could announce the customer's name on every keystroke. Refinement raised the metadata to about 11px and removed the list-level live region. The post-refinement 1440×900 full page, 390×844 and 360×800 layouts were captured and visually reviewed; they retain one profile and no horizontal overflow. The reviewer could not reopen the browser for a second independent critique after the fix, so the final pass was screenshot-reviewed by the implementer rather than presented as a second independent score.

The Impeccable and frontend-design-pro skill references were read and their critique, shape, distill, layout, typeset, animate, adapt, harden, audit and polish workflows were applied manually. The installed Impeccable CLI exposed technical diagnostics but not the requested design-stage commands, and its remote skill operation was unavailable in this environment; this is a documented substitution, not a claim that those commands ran. The Playwright interactive launcher could not open Chromium's remote debugging pipe in this desktop session, so rendered review used the installed Playwright Node runner with the local Chromium executable.

## Final input refinement (2026-12-12)

The plan choices use wider vertical spacing and larger navy names and prices. Their metadata now shows download speed only; device counts, use cases and upload speed no longer compete with the decision. The first preview state gives the white Fibrehood mark and “Let’s build your connection” message more scale, with separate desktop and compact-phone sizing. Playwright exercised all four stages, validation, live preview changes, retained values after Back, and the conditional plan-list scroll cue without submitting a lead. It captured the route at 1440, 1280, 1024, 768, 390 and 360 pixels; each rendered document matched viewport width. Final captures are in `.playwright-cli/signup-final`. `npm test` passed (3/3), focused ESLint passed, and `npm run build` passed with the existing main-bundle size advisory.
