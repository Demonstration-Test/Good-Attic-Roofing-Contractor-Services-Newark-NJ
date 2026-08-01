# Good Attic & Roofing Contractor Services Demo Implementation Plan

**Design specification:** `docs/superpowers/specs/2026-08-01-good-attic-roofing-demo-design.md`  
**Delivery boundary:** Local static owner-review demo; no deployment and no transmitting integration  
**Method:** Concept-first visual approval followed by test-driven implementation

## Phase 0: Visual and media approval gate

### Task 0.1: Generate the complete concept set

Create these five ImageGen UI concepts before interface code:

- `docs/design/concepts/concept-home-hero-desktop.png` at 1440 x 900
- `docs/design/concepts/concept-home-services-reviews-desktop.png` at 1440 x 1100
- `docs/design/concepts/concept-request-desktop.png` at 1440 x 1000
- `docs/design/concepts/concept-home-mobile.png` at 390 x 844
- `docs/design/concepts/concept-request-mobile.png` at 390 x 844

Requirements:

- Keep all UI text and controls readable and intended for code-native implementation.
- Preserve the Weatherline/Newark Field Notes direction, approved palette, Teko/Public Sans typography character, open editorial container model, and exact content boundaries.
- Use only abstract, visibly illustrative roof planes, rain, chalk-line, controlled-water, and lighting motifs.
- Do not depict people, properties, damage, projects, branded vehicles, badges, certifications, statistics, aggregate ratings, or unapproved services.
- Reject any concept that invents hero eyebrows, pills, proof metrics, service claims, or fake operational states.

Inspect each output with `view_image`. Regenerate unclear or inconsistent sections rather than cropping another concept.

### Task 0.2: Record the design and media gate

Create:

- `docs/design/media-manifest.md`
- `docs/design/concept-approval.md`
- `docs/design/media-approval.md`

The manifest records each concept as design-only and every production visual as pending, approved, or rejected. Record Teko and Public Sans licensing. Present the complete concept set and manifest to the user. Stop until the user explicitly approves them. Commit the approved files and approval records before continuing.

## Phase 1: Evidence preservation and project foundation

### Task 1.1: Preserve the supplied review source

Create `docs/source/supplied-reviews-2026-08-01.txt` as a verbatim copy of the supplied attachment. Do not normalize its encoding or edit unrelated/blank entries in the audit source.

Verify:

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath '<attachment path>'
Get-FileHash -Algorithm SHA256 -LiteralPath 'docs/source/supplied-reviews-2026-08-01.txt'
```

The hashes must match.

### Task 1.2: Scaffold the static Next.js project

Create a TypeScript App Router project at the repository root with:

- Next.js and React versions verified from the package registry at execution time
- Tailwind CSS
- GSAP and ScrollTrigger
- Motion
- Three.js and React Three Fiber
- Zod
- Vitest, Testing Library, jsdom, and accessibility matchers
- Playwright for browser verification

Configure:

- `output: "export"`
- `trailingSlash: true`
- strict TypeScript
- ESLint
- `next/font` for Teko 500/600 and Public Sans 400/500/600/700
- scripts for `test`, `test:watch`, `typecheck`, `lint`, `build`, `verify`, and browser QA

Preserve `Master-Roofing-Prompt.txt` as unrelated untracked user material unless the user later requests otherwise.

Run the empty-project baseline:

```powershell
npm run typecheck
npm run lint
npm run build
```

Commit: `chore: scaffold static roofing demo`

## Phase 2: Factual content contract

### Task 2.1: Write failing content-contract tests

Create:

- `tests/content/site-config.test.ts`
- `tests/content/services.test.ts`
- `tests/content/reviews.test.ts`
- `tests/fixtures/supplied-reviews.ts`

Tests must initially fail because production content modules do not exist. Cover:

- Exact display name, Newark location, phone display/link, and daily 8 AM-8 PM hours
- Exactly six approved service IDs
- Exactly six approved review IDs and exact supplied text
- Explicit exclusion of every unrelated and blank fixture ID
- No street address, email, domain, canonical, aggregate rating, review count, or bracketed placeholder

Run each file and confirm the expected missing-module failure.

### Task 2.2: Implement minimal typed content modules

Create:

- `src/content/site-config.ts`
- `src/content/services.ts`
- `src/content/reviews.ts`
- `src/content/route-manifest.ts`

Implement only the data required to make the tests pass. Keep excluded review records out of production modules.

Run:

```powershell
npm test -- tests/content
```

Refactor only after green. Commit: `feat: add verified public content contract`

## Phase 3: Request-preview domain logic

### Task 3.1: Test request validation first

Create `tests/request/request-schema.test.ts` with failing cases for every field boundary:

- Valid and invalid service IDs
- Name 2-80 trimmed characters
- Phone allowed characters, 7-20 total characters, and 7-15 actual digits
- Optional email and 254-character ceiling
- Four callback-period values
- Description 10-500 trimmed characters

Confirm failures because `src/features/request/request-schema.ts` does not exist. Implement the minimal Zod schema, run the test green, and refactor.

### Task 3.2: Test the state machine first

Create `tests/request/request-machine.test.ts`. Cover every valid transition, invalid-event no-op, field preservation, failed-step focus target, failed `PREPARE`, `EDIT`, and full `CLEAR` reset.

Implement:

- `src/features/request/request-types.ts`
- `src/features/request/request-machine.ts`

Use a pure reducer with deterministic state and no browser APIs. Run red, green, and refactor.

### Task 3.3: Test the preview adapter first

Create `tests/request/preview-request-adapter.test.ts`. Prove that the adapter returns either a validated human-readable summary or field issues, and never returns an ID, timestamp, delivery status, or schedule status.

Implement `src/features/request/preview-request-adapter.ts` with only the synchronous `prepare()` method.

Run:

```powershell
npm test -- tests/request
```

Commit: `feat: add local-only request preview domain`

## Phase 4: Static route shell

### Task 4.1: Test the route manifest and global facts

Create failing tests for the exact route list, navigation labels, and shared phone/hours rendering.

Implement:

- `src/app/layout.tsx`
- `src/app/globals.css`
- `src/components/site-header.tsx`
- `src/components/site-footer.tsx`
- `src/components/phone-link.tsx`
- `src/components/business-hours.tsx`
- `src/components/demo-notice.tsx`

Header behavior must keep the phone visible without opening the mobile menu. Footer hours must not calculate live open/closed status.

### Task 4.2: Add route page skeletons from the manifest

Write failing route-render tests, then implement server-rendered pages for:

- Home
- Services overview
- Six service routes
- Reviews
- Request
- Privacy

The request page may mount a client island, but its heading, demo notice, phone fallback, and initial form shell must be present in emitted HTML.

Run unit tests, typecheck, and a static build. Confirm each route creates its own `out/<route>/index.html`.

Commit: `feat: add static route shell`

## Phase 5: Extracted design system

### Task 5.1: Turn the approved concepts into tokens

Create:

- `docs/design/design-system.md`
- `src/styles/tokens.css`
- `src/components/ui/action-link.tsx`
- `src/components/ui/section-frame.tsx`
- `src/components/ui/field.tsx`
- `src/components/ui/arrow-icon.tsx`

Record and implement:

- Exact palette and color-temperature lock
- Typography sizes, weights, line heights, and tracking
- Grid, gutters, maximum widths, and section rhythm
- Button geometry and interaction states
- Field/control typography
- Border, radius, shadow, and line treatments
- Icon metaphor, viewBox, stroke, size, and alignment
- Allowed above-the-fold copy

Add focused component tests before each interactive primitive. Commit: `feat: establish approved weatherline design system`

## Phase 6: Hero environment and motion tiers

### Task 6.1: Test the quality-tier selector first

Create `tests/motion/quality-tier.test.ts` before `src/features/weatherline/quality-tier.ts`. Cover:

- Static precedence
- Missing browser signals
- Exact 2 GB and 4 GB boundaries
- Exact four-core boundary
- 767/768 pixel boundary
- DPR caps and particle counts

Implement the pure selector and run green.

### Task 6.2: Build the static fallback first

Implement a production-quality `ResolvedRoofContour` SVG that matches the approved concept and remains decorative. Add an accessible component test proving it is hidden from the accessibility tree.

### Task 6.3: Build the WebGL enhancement

Implement:

- `src/features/weatherline/weatherline-hero.tsx`
- `src/features/weatherline/weatherline-scene.tsx`
- `src/features/weatherline/resolved-roof-contour.tsx`
- `src/features/weatherline/chalk-line-journey.tsx`

Use dynamic loading for WebGL code, capped DPR and particle tiers, document-visibility pause/resume, and a no-canvas static tier. Register and clean up GSAP/ScrollTrigger within scoped lifecycles. Motion and GSAP must not own the same transform.

Implement the first desktop viewport, capture it at 1440 x 900, compare it with the accepted hero concept via `view_image`, and repair drift before proceeding.

Commit: `feat: build weatherline hero and motion system`

## Phase 7: Homepage, services, and reviews

### Task 7.1: Implement the homepage in approved visual slices

Create focused components:

- `src/components/home/service-navigator.tsx`
- `src/components/home/service-explanation.tsx`
- `src/components/home/review-ledger.tsx`
- `src/components/home/hours-cta.tsx`

Add tests for service routing, review allowlist rendering, and CTA destinations before implementation. Match the accepted services/reviews desktop concept at 1440 x 1100 and the mobile home concept at 390 x 844 before moving on.

### Task 7.2: Implement service and review pages

Use shared data and layouts rather than duplicated facts. Each service route must have distinct plain-language copy while staying inside the approved service boundary. The attic-fan page may mention the supplied review’s third-party context only in the review quotation, not as a generalized company process.

Add render tests, run red/green/refactor, and commit: `feat: add approved service and review experiences`

## Phase 8: Request-preview interface

### Task 8.1: Test the client flow first

Create `tests/components/request-preview.test.tsx`. Cover:

- The notice before the first field
- Service selection and validation
- Details validation and first-invalid-field focus
- Back navigation with preserved values
- Review summary
- Exact final heading `Request prepared—not sent or scheduled.`
- Call, edit, and clear actions
- Absence of success checkmark, confirmation ID, appointment, staff assignment, or delivery wording
- No `fetch`, form action, persistence API, analytics, or console logging

### Task 8.2: Implement the request UI

Create:

- `src/features/request/request-preview.tsx`
- `src/features/request/service-step.tsx`
- `src/features/request/details-step.tsx`
- `src/features/request/review-step.tsx`
- `src/features/request/prepared-step.tsx`
- `src/features/request/request-error-summary.tsx`

Use Motion only for step transitions and respect reduced motion. A failed prepare action focuses the review-level error summary when editable fields are not mounted.

Match desktop and mobile request concepts at their native dimensions. Commit: `feat: add honest local request preview`

## Phase 9: Accessibility, static-output, and factual audits

### Task 9.1: Add automated audits

Create tests/scripts for:

- Static route artifact existence and required emitted HTML
- Broken local links and asset URLs
- Prohibited text and bracketed placeholders
- Duplicate or inconsistent phone/hours facts
- No public street address or excluded review IDs
- No network/persistence calls in the request feature
- Reduced-motion CSS and static hero behavior
- Accessibility semantics for landmarks, controls, labels, errors, and decorative media

Run:

```powershell
npm run verify
```

The command must run unit tests, typecheck, lint, static build, and artifact audits.

### Task 9.2: Browser verification

Use Browser/IAB first. If unavailable or unreliable, record the reason and use Playwright Chromium.

Verify:

- Desktop 1440 x 900 and mobile 390 x 844 native concept viewports
- 320 CSS pixel width and 200% zoom
- Direct navigation to every route
- JavaScript-disabled content
- Reduced motion
- WebGL failure/static tier
- Keyboard navigation and focus management
- Full request path including edit and clear
- Every CTA and phone link
- No console errors, failed assets, layout shift, or horizontal overflow

## Phase 10: Fidelity ledger and final handoff

Create `docs/design/fidelity-ledger-2026-08-01.md`. For every concept, record mismatches and fixes across:

- Visible copy and section order
- First-viewport balance and next-section preview
- Typography and control text
- Palette and background temperature
- Roof/rain/chalk-line treatment
- Container model and spacing
- Icons and action geometry
- Desktop/mobile behavior
- Motion and reduced motion

Use `view_image` on each accepted concept and its latest browser screenshot in the same QA pass. Keep fixing until the implementation is agency-signoff faithful. Remove temporary QA artifacts, run `npm run verify` one final time, and commit the completed local demo.

Do not deploy or push without a separate explicit user request and visual approval of the completed desktop/mobile implementation.
