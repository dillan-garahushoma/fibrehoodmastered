# Research Log

## 2026-12-11 — Setup and first gallery investigation

### Workspace
- Inspected current folder: client reference mockups and screenshots are present; no project files and no Git remote are configured.
- Target `fibrehoodmastered` repository is not checked out in this workspace. Library is provisionally being created under the authorized writable FibreHood folder.
- Established requested directory structure. No external assets or code copied.

### Browser and skill constraints
- The requested `playwright-cli` is installed, but launch failed because its configured Chrome distribution is absent. The CLI recommended installing Chrome, which is not necessary for this read-only research step.
- The interactive Playwright skill specifies a `danger-full-access` sandbox precondition; this environment is managed `workspace-write`, so that workflow cannot be run as documented.
- Used the available Codex browser UI with its Playwright-backed DOM and interaction APIs instead. Opened `https://godly.website`; it redirected to Recent Design Inspiration at `https://recent.design/?ref=godly`.
- Actual skills `impeccable` and `ui-ux-pro-max` located and read. Impeccable’s critique principles apply: mode, attention direction, hierarchy, visual evidence, and preserving brand truth. UI UX Pro Max emphasizes readable type scale, consistent spacing, semantic tokens, accessible contrast, responsive fit, and purposeful motion.

### Recent Design Inspiration — Web category
- URL: `https://recent.design/?ref=godly&category=web`
- Navigation/category interaction: selected the Web filter; URL updated to `category=web`, and the gallery changed to web-specific posts.
- Screenshot reviewed: large, highly open header/intro, then category controls and a multi-column thumbnail stream. At the visible 916×571 viewport, category selection and gallery entry point are all visible. The design feed is image-heavy; small post titles depend on cards/detail pages.
- Opened individual “Plans Hero” post (`https://recent.design/i/fquutvp-hours-plans-page-hero`).
- Source attribution points to X post `https://x.com/hours/status/2119170020412629369`; creator is Human Error / Hours. The page’s own caption describes cyan 3D brand logos around the app icon, using refractive glass, against a black background. The visible screenshot confirms oversized glowing cyan logo forms, a dark field, a centered headline (“Now you have options.”), and a small CTA. This is a static captured composition within the source post; an original live page and responsive behavior were not exposed here.
- Evaluation: dramatic contrast and one focused message give the logo imagery clear hierarchy. For FibreHood, adapt the principle of a single distinctive connectivity artifact anchoring a benefits headline; use existing navy/yellow identity and locally relevant people/infrastructure. Avoid copying the cyan glass material and logo cloud, which would conflict with the client’s established visual language and could impose heavy 3D cost.
- Licensing: observed attribution only. No license permitting screenshot or code reuse established; no asset/code copied. Screenshot was inspected in the browser UI but has not yet been archived locally.
- Outstanding: click through the source post if accessible; investigate full live site and mobile behavior if an original URL is found; continue beyond this single post before considering the gallery researched.

### Research limitations
- No browser screenshot file has been written yet. The browser UI produced an inspectable visual capture, but a local artifact export path has not been established.
- No third-party implementation acquired. No license verified.
- This is only the setup/first-reference batch; all minimum completion gates remain open.

## 2026-12-11 — Awwwards and Land-book visual research

### Awwwards — website gallery and detail pages
- Opened `https://www.awwwards.com/websites/`. Inspected Awards, Category, Tag, Technology, Country and Font filter controls, plus the Website / Collections / Elements navigation. The gallery presented a long list of currently awarded projects with links to project detail pages and creator sites.
- Opened “Where Opportunity Takes Root” (`https://www.awwwards.com/sites/where-opportunity-takes-root`, SOTD 7.26/10). The detail page exposes its original website, palette `#E7E72B`, tags for social responsibility, scrolling, transitions, data visualization and storytelling, and highlighted elements including Page Scroll and Scroll Transition.
- Followed the visible original-site link to `https://opportunity.waltonfamilyfoundation.org/` and inspected its full report-like experience. It organizes the story into numbered chapters: opening thesis, research question, insight cards, explanatory sections, then education/environment/home-region chapters and a synthesis. Headlines and short large statistics interrupt longer editorial copy. The visual home view uses a warm paper-like ground, oversized high-contrast serif display type, small photography tiles placed over the title, and a spare centered brand mark. On scroll, the hero title leaves the viewport and a thin vertical progress line appears; later sections distribute small photos and color squares over large open space. The menu opens a right-hand chapter panel with four named links over a blurred background. Opened and closed the menu.
- Critical deconstruction: the storytelling rhythm translates research into a sequence of claim → evidence → context → program, allowing a dense report to read like a guided journey. The menu names content chapters rather than generic “Section 1” anchors. For FibreHood, adapt this to community connectivity stories: a real place/person, a tangible connectivity barrier, coverage/plan facts, and outcome. Preserve direct paths to prices, coverage and signup; the long-form journey must not hide service tasks. Yellow is its signal color in the Awwwards entry, not a reusable palette license.
- Interaction notes: menu button click toggles the right-side panel; the background blurs and chapter links are visible. Scroll moves from title composition to spatial imagery and chapter content. A fixed right-side chapter/progress control is visible in the story, but detailed timing/easing was not measured. No source code/license inspected. Original-site full-page screenshots are not archived locally.
- Mobile: attempted explicit 390×844 browser viewport override while inspecting Monet below, but observed inner size remained 930×581. Responsive/mobile assessment is therefore unverified in this session.

### Awwwards — Monet 100
- Opened “Monet 100” detail (`https://www.awwwards.com/sites/monet-100`) and followed its original link to `https://100yearsmonet.com/`.
- The live exhibit opens on a full-viewport nighttime garden/house image. Centered typography sets “100” above “WITHOUT MONET”; a circular ENTER affordance sits on the doorway. A vertical Site of the Day tag and a separate download-project tab occupy the right edge. Small disclaimer copy states it is an independent, non-commercial tribute and is not affiliated with a museum or the estate. The Awwwards detail identifies two main colors (#FBF4E6 and #1C2440), and the live page has seven artwork periods, metadata, historical notes, museum sources and a final wraparound water-lilies scene.
- The entrance includes a sound option. I toggled it off and verified the control announced “Sound off”; did not start the sound-enabled experience. A Gallery anchor click did not navigate; the entrance prompt appeared after the page finished loading. A separate click on “All works” also left the entrance in place. The on-page instruction invites hovering a painting, but the available browser controls lacked a hover action. This behavior remains untested.
- Critique: the entry composition binds anniversary, setting and user action in one image; the doorway is both a literal scene detail and a natural focal point for the CTA. The story promises a specific immersive experience, while the historical annotations make its visual timeline meaningful. FibreHood could borrow the scene-to-story approach for a community connectivity narrative, but avoid a full-screen 3D gate before pricing or coverage. The Awwwards page links to a “Download project” service; no project was opened or copied. Though the author labels the tribute non-commercial and the paintings public-domain, that does not grant reuse rights to the site’s composed imagery/code.
- Mobile view: viewport override did not take effect; screen remained 930×581. Awwwards detail mentions a mobile thumbnail element, but it was not opened. Responsive adaptation not confirmed.

### Land-book — pricing gallery and Mixpanel detail
- Opened `https://land-book.com/`; inspected navigation (Websites, Experts, Templates; Websites, Sections, Mobile, Motion, OG Images, Headlines), category filters and pricing category. Rejected the cookie prompt. The Pricing gallery lists full-page examples such as Coder, Frontify, Kinhive, Visual Electric, Mixpanel, Jasper, Folk, Veo, FifthRow, Gladia, Monarch, Hugin, Framer Business, Stripe, Pirsch, Dovetail, Klaviyo, Pitch and Intercom.
- Opened Mixpanel detail (`https://land-book.com/websites/82279-mixpanel-pricing-find-your-plan-and-get-started-mixpanel`). The thumbnail preview shows a white page, restrained top navigation, trust marker (“Trusted by 29,000+ companies”), a centered “Plans that grow with you” headline and three tiers beginning below. Detail metadata exposes 13 captured pages and a Visit website link.
- Attempted the linked live page at `https://mixpanel.com/pricing/?ref=land-book.com`; navigation timed out, and the browser session then stopped responding. The live page, full pricing layout, plan controls and mobile state are unverified.
- Design opportunity: clear headline → trust proof → plan tier sequence compresses high-intent pricing context into the opening viewport. For FibreHood, lead with “choose a connection for your home/business” and only use real approved proof (coverage, support and availability); keep prices and plan differences scannable above the fold. The captured page is an observation, not an assertion that Mixpanel’s current commercial terms are unchanged.
- No source code acquired; no license verified; screenshots were viewed in the browser but not exported locally.

### Current checkpoint
- Four individual references inspected across Recent, Awwwards and Land-book; two original live websites reached (Walton Family Foundation and Monet 100). One source reference is a gallery-only static capture (Hours); one Land-book live destination timed out.
- No code acquired or local experiment rendered. No component licenses verified. Screenshot archival remains outstanding.
- Next: resume browser on a supported route, explore Lapa/Mobbin and component libraries, then prioritize diverse pricing compositions. Continue recording partial metrics honestly; all brief completion gates remain unmet.

## 2026-12-11 — Target repository and client mockups

### Target repository
- Network access to GitHub was blocked in the default shell sandbox. After requesting scoped access, cloned `https://github.com/dillan-garahushoma/fibrehoodmastered.git` to a new `fibrehoodmastered/` folder in this workspace. Git reported it is an empty repository with no commits.
- Moved the prepared `design-intelligence/` library into that repository. No commit or push made. Registry syntax validated locally with PowerShell `ConvertFrom-Json` (three source records).
- GitHub web open also failed via web tool. Client-review repository was not changed or cloned.

### Client mockups reviewed locally
- `coverage-mockup.png`: Harare-anchored map, address check, coverage legend, rollout cards, and community interest flow with Home/Business/Complex-estate audience selector and contact checkbox.
- `partner-mockup-reference.png`: community/developer/property-manager benefits, four-step process, placeholder partner logos and partner enquiry form.
- Private client reference images for Home, Plans, About, Contact, FAQ, Coverage and Partners were visually reviewed locally and remain outside this public repository. They are static reference images, not a live interactive system. Additional screenshots are present but not yet reviewed.
- Recorded page-specific opportunities with truth/accessibility caveats. Notable open point: the static plans reference’s Smart home tier shows speed but no visible price or usage description. This is not filled in; obtain approved information later.
- Several mockup statements (prices, speeds, uptime, coverage, performance, impact figures, free installation and support promises) must be treated as unverified until approved.

## 2026-12-11 — Edge Playwright recovery and Lapa / live pricing research

### Browser recovery
- The desktop has Microsoft Edge but no Chrome. The Playwright CLI default session was empty. Explicit `--browser=msedge` located `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`.
- Running the CLI in the ordinary restricted shell launched Edge and then exited with `TargetClosedError2`. Edge logged failures replacing `Default\DualEngine\SiteList-Enterprise.json` and `SiteList-Consumer.json` under the isolated temporary profile (error `-5`).
- After the user explicitly directed Edge usage, the same Edge command succeeded in the approved elevated environment. Subsequent commands must use that same environment and the named session `fibrehood-research`; normal-sandbox calls cannot see that session.
- Lapa detail and original pages were inspected at desktop width first. A mobile resize was deliberately applied for two responsive checks; the user noted that subsequent work should be desktop. Restored to 1440×1000 and verified the live fal pricing layout there.

### Lapa Ninja — navigation, pricing search, and selected examples
- Opened `https://www.lapa.ninja/`, inspected its main menu, and used its search field. The nav offers Websites, Pages, Sections, Motion, Headlines, OG Images, Fonts, Templates, Tools, Skills and Pro. Searching “pricing” surfaced a “432 Pricing Sections” collection and results including Kite, Strawberry Browser, fal and Steel.
- Opened Kite detail (`https://www.lapa.ninja/post/kite/`), followed the source link to `https://kite.new/`, and opened the live Pricing route. The gallery detail contains a low-fidelity embedded page capture, ads can cover content, and its metadata categorizes it as an AI website example; the actual pricing page is reached through the live site’s nav.
- Opened Strawberry Browser detail (`https://www.lapa.ninja/post/strawberry-browser/`) and followed its source to `https://strawberrybrowser.com/`. On mobile, its opening page uses a centered three-line value proposition, short explanatory copy, two full-width actions, and two character illustrations around a product UI image. A cookie prompt obscured the lower portion. The live page shown did not expose pricing; do not count this as a pricing composition. Lapa's search result/category mapping can be broad or stale.
- Opened fal detail (`https://www.lapa.ninja/post/fal-2/`) and followed its source to `https://fal.ai/`, then used the visible See Pricing link to reach `https://fal.ai/pricing`.
- Desktop fal opening: saturated pink field, oversized two-line headline at left, bold pixel-art mouse illustration at right, and small introductory copy. A row of customer logos and a trust claim separate the hero from the pricing area. At 1440×1000, the following section begins with “Serverless & Compute Pricing”. The desktop scrolled view uses a wide four-column GPU table (GPU, VRAM, List Price, As low as) followed by two large calls to action (Start Building / Contact Sales). This is a usage/capacity comparison, not a three-tier SaaS plan grid.
- Mobile checks: Kite’s plan list stacks vertically (Free then Pro) with a $20/editor/month line and feature bullets; initial viewport after resize had retained scroll position, so it is a scrolled comparison view. fal’s mobile hero compresses the large pixel illustration above/alongside a multi-line headline, but a third-party privacy modal covered much of the viewport until “Reject All” was clicked. Mobile assessment of fal pricing itself is still unverified.
- Interactions: Kite yearly/monthly radio is visible. A direct Playwright click on its screen-reader-only radio was blocked by the visual label and sticky header; clicking the associated label activated Monthly, which then showed Pro at $20 per editor per month. The page also presents Free and Team tiers; details beyond what was captured remain to be recorded.
- Original-site pages and viewport captures were saved under the user’s `.codex/visualizations/2026/12/11/01a26447-68d6-7971-bbea-b683d40922ce/` folder for this private research session. These copyrighted references are not copied into the target repo. The folder includes `kite-pricing.png`, `kite-pricing-mobile.png`, `fal-pricing-desktop.png`, `fal-pricing-desktop-details.png`, `fal-home-mobile.png`, and Lapa detail captures.
- Evaluation: Kite’s toggle makes billing period an explicit choice and connects discount messaging to the annual state. Its plan cards still share a familiar tier layout, but the page explains “No AI credits” before plan comparison. fal’s oversized pixel illustration and unusual pink field give a distinctive identity; the technical pricing table suits an audience comparing compute hardware. FibreHood can adapt the information sequence and comparison clarity, but should replace these brands’ visual assets, color logic and terminology with client-approved content and own imagery.
- Licensing: no source code or permission to reuse page compositions/assets was inspected. Lapa itself states footer screenshots are © their respective owners. The private local captures are for review only; no screenshot or code was placed in the public target repository.

### Lapa Ninja — Steel / usage-based pricing
- Opened Lapa detail `https://www.lapa.ninja/post/steel/` at 1440×1000 and followed its source link to `https://steel.dev/`. Visually inspected the top-of-page desktop hero after returning scroll to zero: a pale green field, directional technical linework, small snowflake-like marks, and the left-aligned “Browser Infrastructure for AI Agents” headline. A whitespace transition leads into a two-column text/product demonstration section.
- Followed the visible Pricing navigation to `https://steel.dev/pricing`. The pricing hero uses a turquoise version of the line motif, followed by three equal-width columns: white Launch, turquoise Scale, and purple/yellow Enterprise. Their visible primary prices were $0 + usage, $250 + usage, and custom + usage. Each column has an audience statement, CTA, usage inclusion, and checkmarked feature list. Color contrast makes progression visible, though color should not be the only way to identify tiers.
- Critique: the hero’s line-field is recognizable as a technical visual system rather than a generic gradient. The tiers move from self-serve to sales-led while giving the enterprise CTA a distinct purpose. FibreHood can differentiate the recommended home plan and the business/enterprise path using approved facts and the established navy/yellow palette.
- No pricing controls or CTAs were activated. Keyboard and mobile behavior were not examined. Prices/credits are observations dated 2026-12-11 and may change. No source code or reuse permission was inspected.

### Lapa Ninja — full pricing-section collection and Stripe
- Opened the full `https://www.lapa.ninja/elements/pricing/` collection at 1440×1000. Its heading states “432 examples” and describes plan tables, comparison layouts and toggles. The desktop page places category pills below the header, then a multi-column gallery. The visible first row includes Kite and fal pricing previews; fixed display ads overlap the bottom rows and can obscure gallery detail.
- Opened Stripe's Lapa detail (`https://www.lapa.ninja/post/stripe-1/`) and followed the source link to `https://stripe.com/`, then its Pricing nav to `https://stripe.com/pricing`.
- Stripe Standard pricing has a centered message (“Pricing that fits your business. Pay as you go, select a subscription plan, or design a custom package.”) with Get started and Contact sales actions. Below, “Start building with these products” introduces wide horizontal product rows: a thin vertical color stripe, product name/explanation/action at left, and price/fee information at right. Payments and Billing rows were visible at desktop.
- Followed the Standard/Custom pricing navigation to `https://stripe.com/pricing/custom`. Its custom route is an enterprise story: centered tailored-offer headline and Contact sales CTA; four benefits in a horizontal feature row (Flexible structures, Volume-based discounts, Global pricing, Cost transparency); a customer-logo strip; then a large case-study panel. It provides a distinct sales path without trying to quote one universal enterprise price.
- Design critique: Standard pricing organizes many products and fee types in repeatable horizontal rows, a useful alternative when plans differ by product or connection type. The custom page makes flexibility tangible before asking for a sales conversation. For FibreHood, this could help separate fixed residential tiers from business/enterprise plans with configurable terms; avoid Stripe's logo treatments, fee claims, exact styling and code.
- No source code or reuse license was inspected. Stripe page content and fees were observed on 2026-12-11 and may change. CTA destinations were not submitted.

### Magic UI — Border Beam component investigation
- Opened the desktop component catalog at `https://magicui.design/docs/components` and the Border Beam page (`https://magicui.design/docs/components/border-beam`). Captured the demo and used the Code tab. The documentation describes a beam of light that travels around its container border. In the preview, a compact purple/cyan highlight moves along the lower edge of a login card; it is a secondary decorative effect around an otherwise conventional form.
- The documented usage example sets `duration={8}` and `size={100}`. The source props default to 50 px, 6 seconds, infinite linear loop, 1 px border, orange-to-violet colors, and expose direction, offset, delay, transition and color controls.
- Inspected the official implementation at `https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/border-beam.tsx`. It uses React, `motion/react`, Magic UI's `cn` helper, offset-path animation and Tailwind CSS v4 utility syntax. No reduced-motion handling is present in the acquired source. The component is pointer-events-free and decorative.
- Verified the repository's `LICENSE.md` is MIT and contains Magic UI's copyright notice. Acquired the source unchanged at `design-intelligence/component-library/magicui/border-beam.tsx` and preserved the MIT notice alongside it. Added an inventory with source/license and compatibility notes.
- FibreHood application: only consider a small beam on a genuinely important plan action or availability state if it adds focus rather than noise. It should never be the only indication that a plan is selected. Continuous animation and Tailwind version dependencies need resolution; prefer a reduced-motion static border or no effect. This code has not been built, locally rendered, keyboard-tested, or validated against a project stack.

### Magic UI — Marquee component investigation
- Opened `https://magicui.design/docs/components/marquee` at desktop width. The preview shows two horizontal rows of repeated testimonial cards with faded edges. The visual reads as an endless social-proof ticker and is visibly animated; content at the edges becomes low-contrast as it enters or leaves the mask.
- The docs expose horizontal/vertical examples and props including `reverse`, `vertical`, `repeat` (default 4), `pauseOnHover` (default false), and duration controlled by CSS (`--duration: 40s` in source). Read the source from `https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/marquee.tsx`.
- The source duplicates children in a flex track, uses Tailwind animation classes and includes `motion-reduce:animate-none`. Hover pause exists but must be explicitly enabled. CSS keyframes (`animate-marquee` / `animate-marquee-vertical`) and the `cn` helper are required; project compatibility has not been checked.
- Acquired the source under the same verified Magic UI MIT license, preserving copyright/permission notice in `component-library/magicui/LICENSE.md`.
- FibreHood application: the motion only works with repeatable, approved real content. Do not use it to add fake testimonials or unapproved partner marks. If real partner/customer material becomes available, enable hover pause, ensure keyboard pause and test the reduced-motion style; otherwise use static proof blocks.

### Magic UI — Animated Beam component investigation
- Opened `https://magicui.design/docs/components/animated-beam` at desktop size. The demo places an OpenAI symbol at center and six surrounding service icons, connected by pale curved SVG paths. Animated color gradients sweep along the paths, suggesting data or integration flow. The relationship is visual rather than a live system indicator.
- Inspected the official source at `https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/animated-beam.tsx`. It measures the container and endpoint DOM rectangles, draws a quadratic SVG path, observes container resizes, and animates a `linearGradient` using `motion/react`. Default duration is 5 seconds and repeat is infinite. It requires endpoint refs, `ResizeObserver`, a `cn` helper, React and Motion. No reduced-motion branch is included.
- Acquired the source in `component-library/magicui/animated-beam.tsx` under the previously verified Magic UI MIT license. It has not been rendered locally. Mobile resizing, endpoint movement without container resize, and browser support for the measured path behavior remain untested.
- FibreHood application: use only for a labeled explanatory diagram with real connections. A decorative beam should not imply that an address is covered, that a network route is active, or that a service is available. Prefer static paths by default and honor reduced-motion preferences before adoption.

### Magic UI — Shimmer Button component investigation
- Opened `https://magicui.design/docs/components/shimmer-button` at desktop width. The preview centers a black pill-shaped button with a moving light around its perimeter and a subtle inset highlight. The effect is continuous; the simple button label remains readable.
- The docs list configurable shimmer color/size, border radius, duration (3 s by default), and background. Inspected official source at `https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/shimmer-button.tsx`: it uses a native button, conic-gradient CSS, hover/active inset shadows, `cn`, Tailwind utilities and two animation keyframe names. The spark container uses `motion-reduce:hidden`; no animation is required for core button visibility.
- Acquired the source under the already verified Magic UI MIT notice. The project’s keyframes and Tailwind v4 compatibility have not been checked, and the component was not locally rendered or keyboard-tested.
- FibreHood application: a constant shimmer may draw too much attention from plan detail or neighboring choices. Treat it as an optional singular highlight, not a default for every CTA. Keep the label, focus state, button color, and contrast sufficient without animation.

### Magic UI — Number Ticker component investigation (not acquired)
- Opened `https://magicui.design/docs/components/number-ticker` at desktop width. The preview shows a large “100” centered in a quiet canvas after an entry count-up. The current screenshot was taken after it settled.
- Inspected source at `https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/number-ticker.tsx`. It uses `useInView` (once), a spring value, and `Intl.NumberFormat("en-US")` to count up/down from a start value. It needs React, Motion and the Magic UI `cn` helper. There is no reduced-motion branch.
- The repository MIT license is verified; no code was acquired because the component has no reduced-motion handling and FibreHood’s visible impact/coverage claims are not approved yet. If considered later, preserve a static final number and never imply a live metric.

### Current checkpoint
- Nine distinct design references now have entries; seven original websites were reached. Six pricing routes/compositions were inspected (Mixpanel gallery preview; Kite; fal; Steel; Stripe Standard and Custom). Lapa Ninja navigation, its full pricing collection, five individual detail pages and five original sites were investigated. Strawberry Browser did not prove to be a pricing example.
- Five components were investigated; four source files were acquired under the verified MIT license and one was rejected as an acquisition candidate. None has been rendered locally. Five motion techniques are documented.
- Twenty-four viewport captures exist only in the private visualization folder; none are copied to the target repository. No local experiment rendered.
- Open work remains extensive: 30 full sites, 10 pricing compositions, 35 component investigations, 15 licensed implementations, 12 motion techniques, 8 heroes, 8 section patterns, 6 responsive studies, and 5 local experiments. Mobbin/Dribbble and named component resources still need investigation. The assignment remains a partial research checkpoint.

## 2026-12-11 — 21st.dev community pricing component (desktop)

- Opened the 21st.dev homepage and component library at desktop width, then inspected the category index and Pricing category (197 listed results). Opened the Prism UI Pricing detail (`https://21st.dev/@Codehagen/components/pricing`) and standalone preview (`https://cdn.21st.dev/bundled/1474.html`).
- Inspected its rendered preview, description, dependencies, marketplace license label, and source link. The visible code panel is demo usage; the detail says the component source is available with a free account. Listed dependencies are lucide-react, framer-motion, canvas-confetti and @number-flow/react.
- At 1440 × 1000, toggled annual billing. The three plan prices updated from $50/$99/$299 to $40/$79/$239 per month, and “billed annually” appeared. Professional is marked “Popular” with a stronger outline and CTA. Saved detail, monthly, and annual captures in the private visualization folder.
- Followed the source link to `https://www.prismui.tech/docs/sections/pricing`. Edge returned HTTP 403 with a Cloudflare security verification page. Did not bypass the challenge. Although 21st.dev lists MIT, the original source and full license notice could not be independently checked; no code was copied. Reuse is not cleared. Verify 21st.dev's visible backlink terms before any future reuse.
- Critique: this is a familiar three-card plan grid. Its useful mechanism is a single billing control that updates every aligned tier consistently. FibreHood should use approved price/term data, disclose cadence, keep the control accessible, and retain a clear reduced-motion state. The emphasized plan must reflect a commercial decision. Confetti was not conclusively observed; mobile behavior was not checked in this desktop pass.
- Added the [21st pricing note](visual-references/pricing/21st-pricing.md) and source-registry entry. Counts now include six component investigations, four acquired components, six motion patterns, and 29 private captures. The brief's completion gates remain unmet; no experiment has been locally rendered.

### 21st.dev — distinct pricing interaction patterns

- Explored the Pricing results route (`https://21st.dev/community/components/s/pricing`), which reported 105+ pricing components; this differs from the earlier category count seen on the general index, so it is recorded as the category page's current listing rather than a fixed library total.
- **Seat-Based Pricing Slider** (`https://21st.dev/@diarmuradi/components/pricing-5`): desktop preview presents one offer, quantity slider, tier label, price, per-seat cost and feature list. Moved the keyboard slider from 10 to 11 seats; the Growth total stayed $59/month while per-seat cost updated from $5.90 to $5.36. Inspected linked JSON source, including named slider labeling and `useReducedMotion()` disabling digit entrance motion. The item showed no license. No code copied; see [seat-based pricing note](visual-references/pricing/21st-seat-based-pricing.md).
- **Split Hero Pricing** (`https://21st.dev/@wrapcoders/components/split-hero-pricing`): desktop preview places offer narrative and a social-proof row on the left, one plan card on the right, with an annual toggle and a custom-volume/SLA sales path. Toggling Yearly changed $29/month to $23/month and displayed the prior price. Marketplace labels MIT; source implementation is account-gated and its complete license notice was not reviewed. No source copied; see [split hero pricing note](visual-references/pricing/21st-split-hero-pricing.md).
- These patterns are distinct from the three-card comparison: quantity-based price, and split narrative plus single offer. They should only be adapted if approved FibreHood commercial terms support them. The seat slider is unsuitable for fixed-price plans; split hero demo proof is fictional/unverified and must not be reused as a claim.
- Saved two viewport captures in the private visualization folder. New cumulative metrics: nine pricing compositions, eight component investigations, four acquired code sources, seven documented motion/interactions, and 31 private screenshots. No local experiment has been rendered. The overall brief remains in progress.

- **Toggleable Add-on Pricing** (`https://21st.dev/@diarmuradi/components/pricing-9`): inspected a base plan with six optional paid modules. Three add-ons totaled $35 on top of a $29 base ($64 total). Enabling the $10 storage option changed the selected count from two to three and the total to $74. The detail page has no displayed license, so source was not copied. See [add-on pricing note](visual-references/pricing/21st-toggleable-addons.md).
- Saved its desktop screenshot in the private visualization folder. Pricing investigations now total ten. Cumulative counts: nine component investigations, four acquired source files, eight motion/interaction patterns, and 32 private screenshots. The remaining brief gates are still unmet; no local component experiment is rendered.

## 2026-12-11 — 21st.dev Insurance Agency Hero (desktop)

- Opened the 21st.dev hero-category entry for Insurance Agency Hero (`https://21st.dev/@wrapcoders/components/insurance-agency-hero`) and followed its standalone preview. The marketplace embed clips the design, so the full preview was opened at 1440 × 1000 for a complete desktop inspection.
- The page uses a centered floating navbar over a full-bleed, darkened home image. A large centered headline and coverage badge sit above an overlay dock: family-count proof at lower left, an active Home quote card, Auto/Boat/Life choices, and a highlighted Bundle all 8 action. Selecting Auto changed the foreground offer from Travelers / $89 to Progressive / $74. Activating the bundle action replaced the hero view with a radial multi-policy summary at $387/month, $68/month savings, and an eight-policy CTA, with a “Back to Hero” control.
- Critique: the photo establishes a service context and the layered dock connects a selection to price and next action. However, the family count, prices, carrier, coverage amount, savings and images are all demo claims. Text/control contrast over the photo and target sizes need responsive checks. Do not use the selector to imply a live FibreHood availability check.
- Marketplace lists MIT, but says the component implementation is available with a free account; full source/license notice were not independently inspected. No code or images were copied. Two desktop screenshots were captured privately (initial and bundle state). See [hero note](visual-references/heroes/insurance-agency-hero-21st.md).
- Cumulative metrics: ten component investigations, four acquired source files, ten pricing investigations, eight motion/interaction patterns, and 34 private desktop captures. No local experiment has been rendered. The broader completion gates remain unmet.

## 2026-12-11 — 21st.dev testimonial component (desktop)

- Opened the Testimonials category (`https://21st.dev/community/components/s/testimonials`), which lists testimonial cards, grids, marquees, and carousel patterns. Selected Quote Crossfade by iBrandify and opened its full desktop preview (`https://cdn.21st.dev/ibrandify/quote-crossfade/default/bundle.1791502306247-edf913bf-9331-47fc-af00-94c64e9fd518.html`).
- The layout gives one quote most of the visual weight, then anchors it with person/role/company, a context label, direct author tabs, previous/next controls, and an ordinal counter. Selected the second tab and confirmed that the quote and identity changed and the group announced “2 of 3.” The preview explicitly labels all sample testimonials fictional. The component advertises animated transitions, but timing and reduced-motion behavior were not verified.
- Marketplace lists MIT. Its usage sample is visible, but the component source and full license notice require an account; no code was copied. The accessible preview has a labelled region, named buttons and selected-state metadata. See [Quote Crossfade component note](component-library/21st-dev/quote-crossfade.md).
- Captured embedded and standalone desktop screenshots privately. Cumulative metrics: 11 component investigations, four acquired source files, 10 pricing investigations, eight verified motion/interaction patterns, and 36 private screenshots. No local experiment has been rendered; completion gates remain open.

## 2026-12-11 — MicroKit Magnetic Fill Button (desktop)

- Opened the 21st.dev button category and inspected Magnetic Fill Button by Henrique. The 21st.dev detail identifies the original MicroKit page and labels it MIT. Followed the source to MicroKit, inspected its live preview and TypeScript/Tailwind source tab, and triggered hover. The button translates a small amount with pointer position while an orange fill rises from the bottom; the hover fill completed in the desktop screenshot.
- Followed MicroKit's GitHub link to the original repository and inspected its full `LICENSE`: MIT, Copyright (c) 2026 Henrique Barone. Acquired the 28-line TypeScript component and preserved the complete license notice at `component-library/21st-dev/`. The implementation uses React pointer events and Tailwind utilities; no Motion package is required.
- Implementation notes: focus-visible receives the fill and a visible outline, but pointer-driven movement has no keyboard equivalent. The source omits `type="button"`, so it would submit a surrounding form by default. `light-dark()` and Tailwind arbitrary utility compatibility are unverified. No local render or test was performed.
- Added inventory, license register and source-registry records. The component is an optional CTA accent, not a repeated style. See [MicroKit component record](component-library/21st-dev/README.md).
- Cumulative metrics: 12 component investigations, five acquired source files, 10 pricing investigations, nine motion/interaction patterns, and 37 private screenshots. No local experiment is rendered; remaining research gates are still open.

## 2026-12-11 — 21st.dev Contact Form (desktop)

- Explored the Forms component category and inspected the Contact Form entry by Kevin Girelli/Corsair UI, then opened the standalone desktop preview. The layout balances contact context and a direct email/response-time fallback on the left against a card form on the right. Name/email share the top row; message spans the width below.
- Inspected the linked GitHub source. It exposes required fields, accepts an async caller `onSubmit`, and supports pending/success/error statuses with separate status and alert regions. No form was submitted; the sample email and one-business-day response promise are demo copy, not FibreHood-approved content.
- The linked repository license is MIT. No code was acquired because the block imports six Corsair UI primitives (`Button`, `Card`, `Field`, `Input`, `Textarea`, and `cn`) plus lucide-react, and the target app's component stack is not established. Copying only the block would be incomplete. See [contact-form research](visual-references/forms/21st-contact-form.md).
- Saved one desktop preview privately. Cumulative metrics: 13 component investigations, five acquired source files, 10 pricing investigations, nine motion/interaction patterns, and 38 private screenshots. No local experiment is rendered; full completion gates remain open.

## 2026-12-11 — Magic UI Blur Fade (desktop)

- Opened the Blur Fade documentation and inspected its desktop masonry-image demo, code example, options and props. The demo staggers nine images through a three-column masonry composition; the rendered screenshot was captured after the entrance had settled. Docs set a 250 ms initial delay and add 50 ms per image, with the `inView` prop enabled.
- Inspected the official source (`https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/blur-fade.tsx`). It uses `motion/react`, a once-only `useInView` observer, opacity, a 6 px default blur and 6 px directional offset. Default duration is 0.4 s. The source has no reduced-motion branch. Acquired the component under the existing Magic UI MIT notice; no demo photographs were copied.
- FibreHood application: can reveal one curated photo sequence or decorative illustration, but should not wrap every paragraph, pricing row or form field. Content must remain fully present when motion is disabled. A reduced-motion adaptation and dependency checks are required before use.
- Added the source to the component inventory and the reveal technique to the motion library. Cumulative metrics: 14 component investigations, six acquired source files, 10 pricing investigations, 10 motion/interaction patterns, and 39 private screenshots. No local experiment is rendered; the assignment remains in progress.

## 2026-12-11 — Magic UI Text Animate (desktop)

- Opened the Text Animate documentation and reviewed its examples: blur by character, slide up by word, scale by text, fade by line, slide left by character, plus delay, duration, and custom variants. Clicked restart controls in the demo. The component supports splitting by whole text, word, character or line.
- Inspected official source (`https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/text-animate.tsx`). It uses Motion, `cn`, variants and staggered segments; an `accessible` option can preserve an accessible text label while hiding animated fragments from assistive technology. No reduced-motion support was present in the source or docs.
- Did not acquire the code because the large, multi-mode component adds complexity without reduced-motion handling. A static text rendering should remain the primary experience; any use should be a short nonessential phrase. Captured the desktop docs page privately.
- Cumulative metrics: 15 component investigations, six acquired source files, 10 pricing investigations, 11 motion/interaction patterns, and 40 private captures. The overall research assignment remains incomplete and no local component experiment is rendered.

## 2026-12-11 — Magic UI Scroll Progress (desktop)

- Opened the Scroll Progress documentation, props and usage at desktop width. The preview note says the line appears below the page navbar, but the embedded example did not visibly show it. Verified the behavior from the official source instead of inferring it from the preview.
- Source `https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/scroll-progress.tsx` binds Motion's `useScroll().scrollYProgress` to `scaleX` on a fixed 1 px full-width gradient at the top. It uses the existing `cn` helper and Motion dependency, and has no explicit reduced-motion or screen-reader treatment. Acquired the source under Magic UI's MIT notice.
- FibreHood fit: useful only as a subtle orientation aid on a genuinely long narrative page. Keep headings and anchors as primary navigation; hide the purely visual line from assistive technology and consider a static state for reduced motion.
- Cumulative metrics: 16 component investigations, seven acquired source files, 10 pricing investigations, 12 motion/interaction patterns, and 41 private screenshots. The research assignment is still incomplete; no local experiment is rendered.
## 2026-12-11 — 21st.dev Sign-up Card (desktop)

- Inspected the sign-up detail and its standalone desktop preview at 1440 px. The preview centers a Tailark account form with Google/Microsoft buttons, paired first/last-name fields, username, password, Continue, and Sign In.
- The detail credits Méschac Irung and places the component in Buttons, but the preview URL is under `larsen66` and the card is branded Tailark. This provenance mismatch remains unresolved. The marketplace source references shadcn controls and Next Link; no complete license was found, so no source was acquired and no auth action was submitted.
- Saved one desktop screenshot privately and added a component note. No third-party assets or code entered the repository.
- Cumulative metrics: 17 component investigations, seven acquired source files, eight 21st.dev component studies, 10 pricing investigations, 12 motion/interaction patterns, and 43 private captures. The broader assignment remains incomplete; no local experiment is rendered.
## 2026-12-11 — 21st.dev Feature Components (desktop)

- Inspected two feature entries and their standalone previews at 1440 × 1000. Split Panel Image-Synced FAQ/Features changes the active question and reveals its answer beside a blurred image; the preview contains remote Pinterest imagery with empty alt text and buttons without `aria-expanded`. The author and preview publisher paths differ. No code was copied.
- Features With Panel presents five numbered rows beside a video panel. Selecting a row changes its visual outline, but the clickable list items are not native buttons and no programmatic selection state was observed. Its two video elements shared a source and the captured frame showed only a wordmark. The MIT-labeled registry endpoint returned HTTP 402 (deployment paused), so no source was acquired.
- Saved two desktop screenshots privately. See [feature component studies](component-library/21st-dev/feature-components.md).
- Cumulative metrics: 19 component investigations (10 21st.dev), seven acquired source files, 10 pricing investigations, 12 motion/interaction patterns, and 45 private captures. The broader assignment remains incomplete; no local experiment is rendered.
## 2026-12-11 — 21st.dev Feature Accordion and Feature Modern (desktop)

- Inspected two more feature references at 1440 × 1000. Dot Matrix Feature Accordion presents six feature buttons alongside a changing financial-app card. The selected item exposes `aria-expanded`, and a separate next-feature control is present; the marketplace description says it auto-advances every 1.85 seconds. Its sample claims and account figures are fictional/demo content. MIT is listed, but source is account-gated and was not acquired.
- Feature Modern preview is a minimal three-column icon-and-copy section under a large heading/subheading. It currently uses Lorem Ipsum. The listing has no visible license label in the inspected view, and the preview publisher differs from the credited author. Source was gated; no copy or source taken.
- Saved both desktop screenshots privately. See [feature component studies](component-library/21st-dev/feature-components.md).
- Cumulative metrics: 21 component investigations (12 21st.dev), seven acquired source files, 10 pricing investigations, 12 motion/interaction patterns, and 47 private captures. Assignment remains incomplete; no local experiment is rendered.
## 2026-12-11 — PrebuiltUI Feature Section (desktop)

- Inspected the Feature Sections listing and standalone preview at 1440 × 1000. It uses a compact section label, heading/introduction, and three evenly spaced icon-led benefit columns. No controls or images appear.
- Preview copy promotes a UI builder and is placeholder product content for FibreHood. The detail view showed usage code but no visible license label or complete notice; its preview path is under `larsen66` while the listing identifies prebuiltui. No code or assets copied.
- Saved a desktop capture privately; see [feature component studies](component-library/21st-dev/feature-components.md).
- Cumulative metrics: 22 component investigations (13 21st.dev), seven acquired source files, 10 pricing investigations, 12 motion/interaction patterns, and 48 private captures. Assignment remains in progress; no local experiment is rendered.
## 2026-12-11 — Continuance (desktop website reference)

- Inspected the Awwwards entry and original site at 1440 × 1000. The settled pre-start hero centers a luminous device beneath an oversized low-contrast wordmark, with small system-state details and a “Press Space to Start” action. Navigation keeps Get the book, Why now, About the author and Top secret visible.
- The site explains that the experience uses gaming and camera integration and makes a no-image-storage/sharing claim. The disclaimer is very small at desktop width. I did not activate the experience because it may request camera access; no source, copy or media were reused.
- Awwwards describes it as a novel promotion and reports Three.js/Next.js plus storytelling, 3D and gesture interaction. See [Continuance desktop reference](visual-references/sites/continuance.md).
- Cumulative metrics: 10 individual references, eight live original sites, 22 component investigations (13 21st.dev), seven acquired source files, 10 pricing investigations, 12 motion/interaction patterns, and 50 private captures. The full assignment remains in progress; no local experiment is rendered.
## 2026-12-11 — Lamp Switch Feature (desktop)

- Inspected the 21st.dev listing and standalone preview at 1440 × 1000. Despite the “Lamp Switch Feature” name and description of a switch-triggered room transition, the supplied preview is a static full-bleed lighting product hero. The DOM has one product-order link and no lighting switch/control.
- Marketplace lists MIT and dependencies on Framer Motion and lucide-react, but source requires a free account. No code copied. Treat the captured visual as a product-story reference, not as evidence of a switch interaction.
- Saved one private desktop capture. See [feature component studies](component-library/21st-dev/feature-components.md).
- Cumulative metrics: 23 component investigations (14 21st.dev), seven acquired source files, 10 pricing investigations, 12 motion/interaction patterns, and 51 private captures. The assignment remains incomplete; no local experiment is rendered.
## 2026-12-11 — Animated Feature Card (desktop)

- Inspected the 21st.dev detail and standalone preview at 1440 × 1000. Three equal benefit cards each pair a numbered index, illustrative image, colored tag and short copy. Hovering the first card lifted it by 10 px. Images use short alt labels.
- Example card text makes health claims and uses externally hosted artwork. No content was copied. The listing identifies Framer Motion but exposes no license label in the inspected view; implementation is account-gated and was not acquired.
- Saved the hover state privately. See [feature component studies](component-library/21st-dev/feature-components.md).
- Cumulative metrics: 24 component investigations (15 21st.dev), seven acquired source files, 10 pricing investigations, 12 motion/interaction patterns, and 52 private captures. The research remains incomplete; no local experiment is rendered.
## 2026-12-11 — Ruixen Feature Accordion Section (desktop)

- Inspected the listing and standalone desktop preview at 1440 × 1000. Six feature rows pair icon, title and count; opening “Real-Time Analytics” shows one image and description. The activated button correctly exposed `aria-expanded=true` in the DOM.
- The analytics preview image appears to depict a generic email UI rather than analytics. Labels, counters and copy are placeholder content. No license was visible in the inspected detail; no implementation or images copied.
- Saved the expanded desktop state privately; see [feature component studies](component-library/21st-dev/feature-components.md).
- Cumulative metrics: 25 component investigations (16 21st.dev), seven acquired source files, 10 pricing investigations, 12 motion/interaction patterns, and 53 private captures. Assignment remains incomplete; no local experiment is rendered.
## 2026-12-11 — Sticky Scroll Cards Section (desktop)

- Inspected the 21st.dev detail and preview at 1440 × 1000 and scrolled through the cards. Four large pastel panels pair left-side copy with right-side images. Computed styles confirmed `position: sticky; top: 200px`, so later cards overlap and replace the prior panel in the same desktop frame.
- Listing describes React, Tailwind and Framer Motion but no license was visible; source is gated. Example concerns local AI search and uses unrelated external imagery. Nothing was copied.
- Saved a desktop mid-scroll screenshot privately. See [feature component studies](component-library/21st-dev/feature-components.md).
- Cumulative metrics: 26 component investigations (17 21st.dev), seven acquired source files, 10 pricing investigations, 12 motion/interaction patterns, and 54 private captures. Assignment remains in progress; no local experiment is rendered.
## 2026-12-11 — Bento Features (desktop)

- Inspected the 21st.dev listing and desktop preview at 1440 × 1000. Five tiles combine a chart, preference switches, a latency metric, a terminal snippet and an avatar stack. Toggling “Weekly digest” updated its `aria-checked` state from false to true.
- The listing labels it MIT, but the full source is account-gated. The sample says each preference saves automatically; persistence across reload/session was not verified. No code, copy or assets copied.
- Saved the toggled desktop state privately. See [feature component studies](component-library/21st-dev/feature-components.md).
- Cumulative metrics: 27 component investigations (18 21st.dev), seven acquired source files, 10 pricing investigations, 12 motion/interaction patterns, and 55 private captures. The research assignment remains incomplete; no local experiment is rendered.
## 2026-12-11 — Interactive Image Accordion (desktop)

- Inspected the 21st.dev detail and preview at 1440 × 1000. A split hero pairs headline/copy/CTA with five vertical image panels; clicking one expands its image and label while the others collapse.
- In the observed DOM the panels are clickable generic divs without native button semantics or a programmatic selected state. The detail source is account-gated and no license label was visible. No code, demo copy or image copied.
- Saved the expanded desktop state privately. See [feature component studies](component-library/21st-dev/feature-components.md).
- Cumulative metrics: 28 component investigations (19 21st.dev), seven acquired source files, 10 pricing investigations, 12 motion/interaction patterns, and 56 private captures. The assignment remains incomplete; no local experiment is rendered.

## 2026-12-11 — Immersive Full Screen Navigation (desktop)

- Inspected the 21st.dev detail and standalone desktop preview at 1440 × 1000. Opening the menu produces a full-screen charcoal panel with four large links, studio intro, two images, socials and a fixed location detail.
- The menu control changed `aria-expanded` false→true and the overlay changed `aria-hidden` true→false. The listing claims clip-path/staggered reveals and a focus trap; timing and keyboard focus cycling remain unverified. All example navigation links are placeholders (`#`). Source is account-gated; no license label was visible in the detail. No assets or code copied.
- Saved the open desktop state privately. See [navigation component study](component-library/21st-dev/navigation-components.md).
- Cumulative metrics: 29 component investigations (20 21st.dev), seven acquired source files, 10 pricing investigations, 12 motion/interaction patterns, and 57 private captures. Research assignment remains incomplete; no local experiment is rendered.

## 2026-12-11 — CTA Section with Noise Shader (desktop)

- Inspected the listing and standalone preview at 1440 × 1000. The section pairs a headline and short support copy with two native button actions on a pale canvas shader surface.
- Marketplace labels it MIT and lists `next-themes`, `lucide-react` and `@paper-design/shaders-react`; complete source and license notice are account-gated. The copy is for a developer component library, not FibreHood. No code or assets copied.
- Saved a private desktop capture. See [navigation and CTA component studies](component-library/21st-dev/navigation-components.md).
- Cumulative metrics: 30 component investigations (21 21st.dev), seven acquired source files, 10 pricing investigations, 12 motion/interaction patterns, and 58 private captures. Research remains incomplete; no local experiment is rendered.

## 2026-12-11 — Minimal Call To Action (desktop)

- Inspected the 21st.dev listing and standalone preview at 1440 × 1000. A centered heading, one short line and two links create a very sparse CTA composition.
- Both demo links point to `/`, the supporting copy is Lorem Ipsum, and listing attribution (Méschac/Tailark) does not match the `larsen66` preview path. No license label was visible; source is account-gated. No code or copy copied.
- Saved one private desktop capture. See [navigation and CTA component studies](component-library/21st-dev/navigation-components.md).
- Cumulative metrics: 31 component investigations (22 21st.dev), seven acquired source files, 10 pricing investigations, 12 motion/interaction patterns, and 59 private captures. Assignment remains incomplete; no local experiment is rendered.

## 2026-12-11 — Floating Nav (desktop)

- Inspected Ruixen’s detail and standalone preview at 1440 × 1000. The bottom capsule has seven icon-and-label buttons. Clicking Search moved the pill indicator from Home to Search.
- Buttons are named, but the selected state did not appear in `aria-current` or `aria-pressed`. The listing describes an icon-only small-screen mode and Framer Motion indicator; this pass inspected desktop only. No license label or source implementation was acquired.
- Saved the Search-selected state privately. See [navigation component studies](component-library/21st-dev/navigation-components.md).
- Cumulative metrics: 32 component investigations (23 21st.dev), seven acquired source files, 10 pricing investigations, 12 motion/interaction patterns, and 60 private captures. Assignment remains incomplete; no local experiment is rendered.

## 2026-12-11 — Ruixen Footer (desktop)

- Inspected the Ruixen footer detail and standalone preview at 1440 × 1000. Five link columns sit alongside a brand mark, short description and social icons; small Pro/New/Hiring badges add status cues. A divider separates the copyright row and repeats key legal destinations.
- Sample internal links route to the 21st.dev referral URL, so preview destinations are placeholders. The listing claims accessible link labels but no license label was visible in this view and source was not acquired. No logo or copy copied.
- Saved one private desktop capture. See [footer component study](component-library/21st-dev/footer-components.md).
- Cumulative metrics: 33 component investigations (24 21st.dev), seven acquired source files, 10 pricing investigations, 12 motion/interaction patterns, and 61 private captures. Assignment remains incomplete; no local experiment is rendered.

## 2026-12-11 — Expanding Arrow Button (desktop)

- Inspected the marketplace detail, public registry JSON and preview at 1440 × 1000. It is a semantic `type="button"`; hover and keyboard focus expand a lime tile into a dotted-arrow trail. The active state fades the visible “Book a demo” label to zero opacity, leaving the control visually unlabeled.
- The public registry implementation includes `useReducedMotion`, shared easing tokens and a hover-capability hook. 21st.dev labels the listing MIT, but I did not verify a complete notice. Its source package also relies on shared local utilities; no source copied.
- Saved the keyboard-focused desktop state privately. See [navigation and CTA component studies](component-library/21st-dev/navigation-components.md).
- Cumulative metrics: 34 component investigations (25 21st.dev), seven acquired source files, 10 pricing investigations, 12 motion/interaction patterns, and 62 private captures. Assignment remains in progress; no local experiment is rendered.

## 2026-12-11 — Book A Call Button (desktop)

- Inspected the detail and standalone preview at 1440 × 1000. Hover changes a dark “BOOK A CALL” pill into a graphic pairing “YOU” with “Let’s talk!” The control is a native button with an accessible name, but the demo has no booking destination or action.
- Marketplace lists MIT and Framer Motion; full implementation and notice are account-gated. The avatar is geometric placeholder art and no human identity is present. No code or content copied.
- Saved a private desktop hover capture. See [navigation and conversion component studies](component-library/21st-dev/navigation-components.md).
- Cumulative metrics: 35 component investigations (26 21st.dev), seven acquired source files, 10 pricing investigations, 12 motion/interaction patterns, and 63 private captures. Source-acquisition, full-site, responsive-study and local-render gates remain open.

## 2026-12-11 — Magic UI Number Ticker source acquisition

- Reopened the official raw source in desktop Edge and acquired `number-ticker.tsx` verbatim under the already inspected Magic UI repository MIT notice. Updated the inventory and source registry.
- The implementation uses `motion/react`, `useInView` once, a spring, an optional delay and `Intl.NumberFormat("en-US")`. It has no reduced-motion branch and mutates displayed text through a Motion value listener. The target project lacks verified Motion and `cn` setup, so this remains a licensed candidate, not a ready integration.
- Acquired reusable sources: eight of the 15 requested. No code was locally rendered or tested.

## 2026-12-11 — Magic UI Text Animate source acquisition

- Inspected the official raw component source in desktop Edge and acquired `text-animate.tsx` verbatim under the already verified Magic UI MIT notice.
- The component supports whole-text, line, word and character variants. Its default accessibility mode supplies a complete label, hides the visual fragments from assistive technology and provides screen-reader-only text. The source has no reduced-motion branch and depends on Motion plus `cn`.
- Acquired reusable sources: nine of the 15 requested. Inventory and registry now reflect the source. No code was locally rendered or tested.

## 2026-12-11 — Monument desktop reference

- Opened the Awwwards project detail and followed its original-site link. Inspected the live desktop homepage at 1440 × 1000, scrolled the hero footage, opened the full-screen menu, and reviewed the long-page heading sequence.
- The hero combines a coral/red split composition, moving film, giant condensed type, a low-left serif positioning line and narrow fixed side rails. Scrolling changes the footage while keeping the headline and rails; opening the menu replaces the hero with a coral patterned panel of oversized stacked links next to a behind-the-scenes frame.
- Captured three desktop states privately and documented the reference. The live site produced console errors/warnings; no source or media was copied.
- Cumulative metrics: 11 individual design references (9 original sites), 10 pricing investigations, 35 component investigations, nine acquired source files, 12 motion patterns and 66 private captures. The 30-reference, responsive, locally-rendered and remaining source-acquisition gates are still open.

## 2026-12-11 — Premotio desktop reference

- Opened its Awwwards detail and followed the live link. Inspected the original at 1440 × 1000 and reviewed the homepage heading sequence, top navigation, preset list and card-deck hero.
- The opening state pairs very large typographic categories and a single arrow-selected item with a small diagonal deck of product art on a white field. The complete page is unusually long; its visible headings indicate sections for presets, editor capability, trial, saving, paid limits, pricing and contact. The detail page documents motion effects that were not verified in depth on this pass.
- Captured the desktop hero privately. Left its optional analytics cookie choice untouched; no source or media was copied.
- Cumulative metrics: 12 individual design references (10 original sites), 10 pricing investigations, 35 component investigations, nine acquired source files, 12 motion patterns and 67 private captures. The full-site, responsive, locally-rendered and remaining source-acquisition gates remain open.

## 2026-12-11 — PDA Architecture desktop reference

- Opened the Awwwards detail, followed the English original, inspected the 1440 × 1000 hero, scrolled into the project statement and opened the full-screen navigation. The custom `.lenis` container required pointer placement over the canvas for wheel scrolling.
- The aerial Paris hero, compact top navigation, full-bleed project imagery and dark menu create a calm studio presentation. The menu’s close button exposed an accessible name and expanded state. Awwwards lists additional page/filter/media transitions that were not all directly tested here.
- Saved desktop captures privately. The cookie banner remained untouched; no source or imagery was reused.
- Cumulative metrics: 13 individual design references (11 original sites), 10 pricing investigations, 35 component investigations, nine acquired source files, 12 motion patterns and 69 private captures. The full-site, responsive, locally-rendered and remaining source-acquisition gates remain open.

## 2026-12-11 — Casa Momo desktop reference

- Followed the Awwwards detail to the live homepage, Apartments index and Boutique N°1 page. Inspected each at desktop width and reviewed the apartment facts and booking routes.
- The homepage pairs warm interior film with oversized cream typography and compact booking navigation, then transitions into a dark, large-type story section. Nine unit cards are grouped by type and expose useful area/guest/bed/parking facts before a dedicated detail route provides features, location and availability.
- Captured the homepage and two apartment states privately. No booking flow was entered and no site assets/code were copied.
- Cumulative metrics: 14 individual references (12 original sites), 10 pricing investigations, 35 component investigations, nine acquired sources, 12 motion patterns and 71 private captures.

## 2026-12-11 — Polpharma Biologics desktop reference

- Followed the Awwwards project link to the original and inspected the 1440 × 1000 hero, first company statement, scroll movement and navigation state. The page explains the lifecycle through sections covering development, regulatory support, supply and pipeline.
- A deep-teal field, centered serif statement, small sans-serif proof line and fixed capsule navigation establish a restrained corporate language. Scrolling exposes a second framed statement and a molecular form. The Company nav’s `aria-expanded` remained false after the attempted click, so that dropdown behavior is not confirmed.
- Saved two desktop captures privately. No code or branded content was copied.
- Cumulative metrics: 15 individual design references (13 original sites, including the required eight Awwwards projects), 10 pricing investigations, 35 component investigations, nine acquired sources, 12 motion patterns and 73 private captures. The full-site, responsive, locally-rendered and remaining source-acquisition gates remain open.

## 2026-12-11 — Five additional Magic UI source acquisitions

- Inspected official desktop docs and raw source for Dotted Map, Hero Video Dialog, Animated List, Ripple Button, Animated Circular Progress Bar and Progressive Blur. Verified all against the shared official repository MIT notice and stored the verbatim source files in `component-library/magicui/`.
- The acquisitions raise the library to 15 reusable source files: 14 Magic UI plus one MicroKit. New concerns recorded: sample map markers can falsely imply coverage; the video-dialog close icon lacks an accessible name and the dialog lacks focus trapping; animated lists have no reduced-motion/live-region handling; ripple button omits a default `type`; the gauge lacks progress semantics; progressive blur can compromise contrast.
- None has been adapted, locally rendered, compiled or functionally tested. Dependencies/keyframes and compatibility remain unverified in the empty target repository.
- Current counts: 41 component investigations and 17 documented motion techniques. The 15-source threshold is reached; local rendering and validation gates remain open.
