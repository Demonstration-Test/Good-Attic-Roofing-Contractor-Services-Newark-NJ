# Good Attic & Roofing Contractor Services Demo Design

**Status:** Approved in conversation on August 1, 2026  
**Implementation target:** A static, owner-review demo for Good Attic & Roofing Contractor Services in Newark, New Jersey  
**Primary conversion:** A phone call to `(973) 582-7466`  
**Secondary conversion:** A local-only request preview that never sends, stores, or schedules anything

## 1. Purpose

Create a cinematic, accessible, conversion-focused website that an owner can evaluate before approving real business integrations. The demo should communicate protection and clarity without fabricating company proof, operational capabilities, or availability.

The experience will be credible enough for owner review while making its non-operational boundary unmistakable. It must not imply that a request, appointment, inspection, estimate, or callback has been transmitted or confirmed.

## 2. Verified Public Content Contract

Only the following business facts may appear as facts:

| Field | Approved value and use |
| --- | --- |
| Display name | Good Attic & Roofing Contractor Services |
| Location | Newark, New Jersey |
| Phone | `(973) 582-7466`, linked as `tel:+19735827466` |
| Hours | 8 AM-8 PM every day |
| Public street address | Omit. The supplied street address establishes Newark as the location only. |
| Email | Omit because none has been verified. |
| Domain and canonical URL | Omit because none has been verified. |
| Logo | Use a text-only wordmark because no approved logo asset exists. |

The public service catalog is limited to categories evidenced by the supplied customer reviews:

1. Roofing
2. Gutter cleaning
3. Attic insulation
4. Air-duct and dryer-vent cleaning
5. Chimney repair
6. Attic-fan work

Service copy may explain these categories in plain, non-promissory language. It may not add specific materials, proprietary methods, inspections, response times, warranties, prices, emergency availability, geographic coverage, certifications, licenses, insurance, bonding, financing, manufacturer relationships, energy savings, safety outcomes, or guaranteed results.

### 2.1 Approved review content

The demo may display these six relevant reviews exactly as supplied. It may identify each reviewer and show the supplied five-star rating. It will omit relative dates because they become stale. It will not calculate or state an aggregate rating or review count.

Each approved public review receives a stable source ID in `src/content/reviews.ts`. That production module contains only the six approved records. The only publishable IDs are:

- `mazed-shake`
- `janice-burke`
- `mamie-martinez`
- `dalu-suter`
- `elizabeth-dean`
- `eileen-edwards`

The complete supplied corpus and its publication statuses exist only in the test fixture `tests/fixtures/supplied-reviews.ts`; excluded records never enter the production content module or client bundle. The fixture is transcribed from the user-supplied August 1, 2026 review attachment, which is preserved verbatim for audit at `docs/source/supplied-reviews-2026-08-01.txt` before fixture creation. Records for Doris Nicholson, Sherree Hill, Nena Rodriguez, Suhad Ak (Gowan), Pat Taylor, A G, Francisco Colon, Edward McGrady, Angie Rocha, and Angela Ocasio Ocasio are marked `excluded_unrelated` in that fixture. Records for Cristina G, Maria Maticorena, Pebbles Smart, Danza Alme, Lorya Jones, Sandra Omogbai, Bris Bonilla, and Gladys Hunt are marked `excluded_blank`. Tests compare the six production IDs against the approved allowlist and assert that every excluded fixture ID is absent from the production collection.

**Mazed Shake**

> Used their gutter cleaning service for the first time this spring and was blown away by the attention to detail. They checked every downspout, cleared all debris, and even noted a small crack we missed!

**Janice Burke**

> Excellent attic and roofing contractor services have left me very satisfied! I needed assistance cleaning my air ducts and dryer vent because I live in Newark. Additionally, they performed excellent work on some minor chimney repairs and attic insulation upgrades. Patrick was professional, polite, and on time. The team arrived on schedule and went over each step of the procedure. I adore that they provide a wide range of services, such as attic and roofing solutions. Now my house seems safer and fresher. I will definitely give them another call.

**Mamie Martinez**

> I contacted Good Attic & Roofing Contractor Services in Newark for a dryer vent cleaning, and I couldn’t be happier. Gino did an outstanding job, removing all the lint buildup and improving my dryer's performance. He also checked my chimney and recommended essential maintenance. I feel much safer now—excellent service and highly recommended!

**Dalu Suter**

> For attic insulation or dryer vent cleaning, I strongly endorse Good Attic & Roofing Contractor Services in Newark! Gibson possessed extensive knowledge and demonstrated professionalism. He placed top-notch insulation in the attic, lowering my energy costs, and meticulously cleaned my dryer vent, averting a possible fire risk. The service was outstanding, and I will certainly be utilizing them again

**Elizabeth Dean**

> Good Attic & Roofing Contractor Services Newark, NJ was great at helping me get my attic plans sorted and then changing things up as the install required modifications. Communication was top shelf. They were fast and efficient and the third party who handled my attic fan install was quick and friendly. Thanks Franco!

**Eileen Edwards**

> Versatile roofing expertise. From traditional to modern styles, Adan delivered a flawless roof replacement that complemented my home's aesthetic. Their diverse skill set and commitment to customer satisfaction make them a reliable roofing partner. Thanks Roofing Contractor Services!

All unrelated location reviews, blank ratings, and reviews about other businesses are excluded mechanically from the public content collection.

## 3. Explicit Non-Goals

The demo will not include or claim:

- A working email, CRM, scheduling, estimating, SMS, upload, map, analytics, or payment integration
- A confirmed request, appointment, inspection, estimate, callback, crew assignment, or response time
- Emergency, storm-response, commercial-roofing, financing, warranty, insurance-assistance, or maintenance-program capabilities
- A project gallery, before-and-after work, team biographies, fleet imagery, business history, awards, badges, statistics, licenses, registrations, certifications, or manufacturer relationships
- A street address, email address, public service-area boundary, ZIP checker, aggregate rating, review count, domain, or canonical URL
- Stock or generated people, houses, damage, repairs, projects, crews, branded vehicles, customers, documents, reviews, or proof
- Deployment or publication

## 4. Information Architecture

The static route contract is:

| Route | Purpose |
| --- | --- |
| `/` | Cinematic overview and primary conversion path |
| `/services/` | Overview of the six approved service categories |
| `/services/roofing/` | Plain-language roofing category page |
| `/services/gutter-cleaning/` | Gutter-cleaning category page |
| `/services/attic-insulation/` | Attic-insulation category page |
| `/services/air-duct-dryer-vent-cleaning/` | Combined air-duct and dryer-vent category page |
| `/services/chimney-repair/` | Chimney-repair category page |
| `/services/attic-fan-work/` | Attic-fan category page, including the review-disclosed third-party context without generalizing it into a company-wide policy |
| `/reviews/` | Six approved reviews, with no aggregate rating |
| `/request/` | Local-only guided request preview |
| `/privacy/` | Demo-specific privacy and non-transmission notice |

The main navigation contains `Services`, `Reviews`, and `Request`. The phone number is visible without opening a menu on desktop and mobile. The footer repeats the name, Newark location, phone, hours, route links, and demo notice.

No About, Projects, Financing, Commercial, Storm, Emergency, Service Areas, or Contact route is created without owner-approved content.

Next.js uses `output: "export"` and `trailingSlash: true`. Every route above must emit its own `<route>/index.html` artifact with its route heading, global navigation, phone action, and footer hours in server-rendered HTML. Service copy is required in the emitted HTML for `/`, `/services/`, and each applicable service route. Review text is required in the emitted HTML for `/` and `/reviews/`. The request route emits its demo notice and initial form shell; the privacy route emits its privacy and non-transmission copy. Client navigation is enhancement only. The route verification test opens the emitted HTML files directly and the browser QA loads each deep URL as a fresh navigation with JavaScript disabled.

## 5. Homepage Narrative

The homepage follows a five-part conversion sequence:

1. **Hero:** `Protection, restored.` The supporting line identifies the approved service family and Newark location without implying broader coverage. Primary action: `Call (973) 582-7466`. Secondary action: `Prepare a service request`.
2. **Concern navigator:** Six clear service paths. The roofing item may use `Roofing concern` rather than splitting repair and replacement into separate unverified offerings.
3. **Service explanation:** Concise, non-promissory summaries that help visitors choose a relevant category.
4. **Customer reviews:** A curated presentation of the six approved reviews, explicitly avoiding aggregate claims.
5. **Hours and final action:** `Open 8 AM-8 PM every day` may be shown only as the supplied schedule, not as real-time open/closed status. The final panel prioritizes the phone call and offers the local request preview.

## 6. Visual System

### 6.1 Creative direction

The approved direction is **Weatherline with Newark Field Notes**: a cinematic movement from exposure to protection, overlaid with restrained technical annotation.

The page begins in asphalt-dark weather with a visibly illustrative roof contour, a light rain field, and an unresolved seam. As the user progresses, a chalk-orange line traces the roof edge, resolves the contour, and guides water toward a gutter. Later sections become brighter, drier, and more ordered.

The environment must remain abstract and non-documentary. It cannot resemble a claimed customer property, completed project, real leak, inspection finding, or repair record.

### 6.2 Tokens

- Asphalt black: `#101417`
- Rain blue: `#526B78`
- Galvanized gray: `#AEB8B8`
- Dry warm white: `#F2EBDD`
- Chalk orange: `#F0642D`
- High-contrast white: `#FFFDF8`

The exact accessible variants may be adjusted during implementation while preserving this relationship.

Use **Teko** at weights 500 and 600 for major headings and **Public Sans** at weights 400, 500, 600, and 700 for body and controls. Both are OFL-1.1 licensed and must be bundled into the static build through `next/font`, with stable fallbacks and no runtime dependency on a third-party font host. Their license records belong in the media manifest.

### 6.3 Media ethics and manifest

Before interface implementation, create `docs/design/media-manifest.md` for every generated or supplied production visual. For each asset record: ID, filename, source, section, aspect ratio, desktop/mobile use, alt treatment, documentary/decorative status, rights status, and approval status. Status is one of `pending`, `approved`, or `rejected`.

The user is the approver. The manifest and concept images are presented in conversation for explicit approval. Any `pending` required production asset blocks interface implementation; a `rejected` asset is removed from the design and code plan; only `approved` assets may enter `public/`. Approval is recorded with the date and approved asset IDs in `docs/design/media-approval.md` and committed before interface code begins.

Generated media is limited to abstract, clearly decorative roof planes, rain, chalk lines, water paths, material-like textures, and lighting fields. It must not create a realistic property, roof damage, project, worker, customer, vehicle, or company proof.

## 7. Motion and Rendering Boundaries

Motion responsibilities are isolated so two libraries never control the same transform:

- React Three Fiber renders the hero’s abstract roof planes, rain particles, and changing environmental light.
- GSAP with ScrollTrigger controls the long chalk-line journey, section-linked weather transition, and water-shedding path.
- Motion controls navigation states, button feedback, service reveals, review transitions, and request-step transitions.
- Native browser scrolling is used. Lenis is not included in the demo.

The WebGL quality tier is selected by a pure, unit-tested function:

- `static`: reduced motion is requested, data saver is enabled, WebGL initialization fails, or the device reports 2 GB or less of memory.
- `reduced`: viewport width is below 768 CSS pixels, reported device memory is 4 GB or less, or hardware concurrency is 4 or fewer logical processors.
- `full`: none of the static or reduced conditions applies.

Browsers that do not expose device memory or hardware concurrency simply ignore the missing signal. Full quality caps device pixel ratio at 1.5 and renders at most 500 rain particles. Reduced quality caps device pixel ratio at 1 and renders at most 120 rain particles with simplified lighting. Static quality mounts no canvas and shows the resolved SVG roof contour. The renderer stops its animation loop while `document.visibilityState !== "visible"` and resumes only on visibility return.

Quality-tier tests cover precedence (`static` always wins), missing browser signals, and the exact boundaries at 2 GB, 4 GB, four logical processors, and 768 CSS pixels.

If WebGL fails or is disabled, the static SVG roof contour preserves the composition and meaning.

`prefers-reduced-motion: reduce` removes scroll scrubbing, particle movement, parallax, animated counting, and smooth scrolling. Content appears immediately, and the roof contour is shown in its resolved state.

## 8. Request Preview Contract

The request preview is a client-only state machine with three steps:

1. **Service:** Select exactly one of the six approved service categories.
2. **Contact and concern:** Enter name, phone, optional email, preferred callback period, and a short description.
3. **Review:** Inspect the locally prepared summary before reaching the final local state.

Client-side Zod validation provides helpful field errors. The form does not call `fetch`, submit an HTML form action, write to cookies, local storage, session storage, IndexedDB, analytics, console logs, or any external provider. It does not accept files or property-access details.

The typed input contract is:

- `serviceId`: one of the six approved service IDs
- `name`: trimmed, 2-80 characters
- `phone`: trimmed, 7-20 characters, containing only digits, spaces, parentheses, `+`, hyphens, or periods, and containing 7-15 digits after punctuation and spaces are removed
- `email`: optional; empty or a syntactically valid address of at most 254 characters
- `callbackPeriod`: `morning_8_12`, `afternoon_12_4`, `evening_4_8`, or `no_preference`
- `description`: trimmed, 10-500 characters

The state values are `service`, `details`, `review`, and `prepared`. Supported events are:

- `SELECT_SERVICE`: set the service and remain on `service`
- `CONTINUE`: validate the current step, then advance from `service` to `details` or `details` to `review`
- `UPDATE_FIELD`: update one details field without leaving the state
- `BACK`: move `details` to `service` or `review` to `details`, preserving values
- `PREPARE`: validate the complete input; move `review` to `prepared` only when `PreviewRequestAdapter.prepare()` returns `ok: true`
- `EDIT`: move `prepared` to `details`, preserving values
- `CLEAR`: erase every value and return to `service`

Invalid events leave state unchanged. A failed `CONTINUE` keeps the current `service` or `details` state. A failed `PREPARE`, including `PreviewRequestAdapter.prepare()` returning `ok: false`, keeps the `review` state. Every validation failure maps `FieldIssue[]` to inline messages, returns focus to the first invalid field in the current step, and never advances the machine.

The non-transmission notice appears before the first field, on the review step, and in the final state. The final heading is exactly:

> Request prepared—not sent or scheduled.

Supporting copy tells the visitor to call `(973) 582-7466` to contact the business. Available actions are `Call now`, `Edit request`, and `Clear request`. There is no success checkmark, confirmation number, appointment time, staff assignment, or thank-you language that implies delivery.

The only adapter is a synchronous, pure `PreviewRequestAdapter` with one method: `prepare(input: RequestInput): PreviewResult`. `PreviewResult` is either `{ ok: true, summary: RequestSummary }` or `{ ok: false, issues: FieldIssue[] }`. The summary contains the validated human-readable fields only; it has no confirmation ID, timestamp, delivery status, or scheduling status. No submit or delivery method exists. A future operational adapter is a separate design task and is out of scope until the owner approves destination, consent language, privacy terms, server validation, spam protection, rate limits, idempotency, logging, retention, and failure handling.

## 9. Component and Data Boundaries

The implementation should keep these units independently understandable and testable:

- `siteConfig`: approved name, location, phone, and hours
- `services`: six-item public catalog and route metadata
- `reviews`: six-item approved review collection only
- `routeManifest`: expected static public routes
- `SiteHeader` and `SiteFooter`: global navigation and contact facts
- `WeatherlineHero`: WebGL scene plus static fallback, with no business content ownership
- `ChalkLineJourney`: GSAP lifecycle and reduced-motion behavior
- `ServiceNavigator`: service discovery using the public catalog
- `ReviewLedger`: exact review rendering without aggregation
- `BusinessHours`: supplied schedule without live open/closed claims
- `RequestPreview`: local state machine and field validation
- `DemoNotice`: reusable non-transmission language
- `PreviewRequestAdapter`: pure local summary boundary with no delivery method

Components consume typed data rather than duplicating business facts. Tests should fail when a component hard-codes a second phone number, hours string, service list, or review.

## 10. Error and Fallback Behavior

- **JavaScript unavailable:** Static service content, reviews, hours, navigation, and `tel:` links remain usable. The request preview is replaced by a call-only notice.
- **WebGL unavailable:** Render the static SVG hero and skip the canvas.
- **Animation initialization fails:** Content stays visible in its final readable state.
- **Invalid request field:** Show a specific inline message, preserve other local values, and focus the first invalid field after validation.
- **Unexpected request action:** Ignore the event, keep the current state unchanged, and never imply success. A failed `PREPARE` action follows the explicit review-state behavior in Section 8.
- **Missing decorative media:** Preserve layout with CSS color and line treatment; do not show a broken-image icon or placeholder box.
- **Slow connection:** Critical copy, navigation, phone action, and static background render before optional animation code.

## 11. Responsive and Accessibility Requirements

Desktop uses asymmetric editorial composition with wide illustrative roof fields and narrow technical copy columns. Mobile becomes a direct vertical journey with a compact header and persistent phone action. The phone remains visible without opening the menu, but the sticky action must not cover content or form controls.

Required behavior:

- Semantic landmarks and a logical heading hierarchy
- Keyboard-operable navigation, menu, service controls, reviews, and request steps
- Visible focus styles and WCAG AA contrast for text and interactive controls
- Labels, instructions, error associations, and focus management for the request preview
- Decorative canvas and line art hidden from the accessibility tree
- No information conveyed by color, animation, or 3D treatment alone
- No horizontal overflow at 320 CSS pixels or 200% zoom
- Stable layouts before and after optional media loads
- Touch targets sized for mobile use
- Motion fully removed or reduced according to user preference

## 12. Metadata and Structured Data

Metadata may state the approved display name, Newark location, phone, hours, and six service categories. It must not include the private street address, unverified email, invented domain, canonical URL, aggregate rating, review count, price range, service-area geometry, opening-status calculation, or unverified business classification details.

Static `robots.txt` and `sitemap.xml` may be generated only after a real public origin is supplied. The owner-review demo does not need indexation assets.

## 13. Verification and Acceptance

Automated verification must cover:

- The centralized business-fact contract
- Exactly six approved service records and six approved review records
- Exclusion of known unrelated and blank reviews from public data
- Every route in the route manifest
- Consistent `tel:+19735827466` links
- Hours shown as 8 AM-8 PM every day
- No public street address, bracketed placeholder, unsupported service, aggregate rating, or invented operational claim
- Request validation and every state transition
- No network call or browser persistence from the request preview
- Reduced-motion behavior
- Type checking, linting, unit tests, and production static build

Browser verification must cover desktop and mobile navigation, direct deep routes, every service page, every CTA destination, phone links, the complete request-preview path, JavaScript-disabled content, WebGL fallback, reduced motion, keyboard focus, 200% zoom, animation settling, console errors, broken assets, and horizontal overflow.

Visual verification must compare approved section concepts against desktop and mobile implementation screenshots. The final fidelity ledger records at least five concrete checks across copy, layout, typography, palette, media treatment, spacing, mobile behavior, and motion.

Before implementation, create and present this reproducible baseline set in `docs/design/concepts/`:

- `concept-home-hero-desktop.png` at 1440 x 900
- `concept-home-services-reviews-desktop.png` at 1440 x 1100
- `concept-request-desktop.png` at 1440 x 1000
- `concept-home-mobile.png` at 390 x 844
- `concept-request-mobile.png` at 390 x 844

The user approves the complete set in conversation. Record the approved filenames, dimensions, and approval date in `docs/design/concept-approval.md`. Those committed files become the visual baseline; any regenerated concept requires new approval. Browser screenshots are captured at the matching dimensions where supported and compared directly with `view_image` before handoff.

## 14. Owner Activation Boundary

The demo can become operational only after the owner reviews the design and supplies or approves the necessary business facts, operational destination, privacy and consent language, and public media. Activation is a separate project phase and is not implied by approval of this design.

Until then, the phone call is the only real contact action. The request preview remains local, non-persistent, non-transmitting, and explicitly unconfirmed.
