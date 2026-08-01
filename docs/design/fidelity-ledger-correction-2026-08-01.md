# UI Fidelity Correction Ledger

**Baseline:** Five approved concept boards in `docs/design/concepts/`

**Corrected captures:** Five screenshots in `docs/design/qa-correction/`

**Release status:** Explicitly approved by the user on August 1, 2026; cleared for GitHub Pages deployment

## Direct comparison

| Baseline and corrected capture | Required relationship | Corrected result |
| --- | --- | --- |
| `concept-home-hero-desktop.png` / `home-hero-desktop-1440x900.png` | Dark cinematic hero, live copy on the left, detailed roof/gutter field on the right, service transition near the lower edge | Matches the approved reading direction and section boundary. Higgsfield media restores material depth, rain, orange seam, blue water, and technical linework. |
| `concept-home-services-reviews-desktop.png` / `home-services-reviews-desktop-1440x1100.png` | Six open technical service rows followed by substantive review content | All six approved services and both featured review cells enter the reference viewport. No generic cards or unsupported services were introduced. |
| `concept-request-desktop.png` / `request-details-desktop-1440x1000.png` | Warm compact form plane, dark illustrated information rail, and footer relationship | The form, complete illustrated rail, call alternative, hours, and footer appear within the reference viewport. The request remains local-only. |
| `concept-home-mobile.png` / `home-mobile-390x844.png` | Tall immersive roof/gutter journey, live headline and CTA, one-line concern transition, sticky phone action | Matches the approved vertical narrative without horizontal overflow or CTA overlap. |
| `concept-request-mobile.png` / `request-mobile-prepared-390x844.png` | Cinematic prepared heading, compact three-row request hierarchy, call/edit/clear actions | Uses service, preferred callback, and combined contact details in the approved order; the duplicate global call bar is removed only in this state. |

## Concrete parity checks

1. **Copy:** All headings, phone actions, hours, notices, service names, and reviews remain code-native. The exact non-transmission heading is unchanged.
2. **Composition:** Hero and prepared-state media occupy the same dominant region and reading direction as the concepts. Desktop section boundaries and mobile transitions remain within the design specification tolerances.
3. **Typography:** Teko remains the condensed display face and Public Sans the body face. Hero type is rebalanced so the artwork remains a co-equal focal point.
4. **Palette:** Asphalt black, rain blue, galvanized gray, warm dry paper, and chalk orange remain locked to the approved system.
5. **Media treatment:** Responsive AVIF/WebP artwork replaces the coarse polygonal WebGL roof. Every rendered visual is decorative with empty alt text and an accessible CSS fallback field.
6. **Services and reviews:** All six service rows and substantive portions of both featured review cells appear in the 1440 x 1100 capture.
7. **Request layout:** The 1440 x 1000 details capture includes the form plane, illustrated gutter rail, phone alternative, hours, and footer relationship.
8. **Mobile behavior:** The 390 x 844 homepage retains the long gutter descent and the concern transition. The prepared request returns to the top after preparation and prioritizes service, callback, and contact context.
9. **Motion:** Rain and field-line motion are CSS overlays; the chalk journey remains isolated. Reduced motion disables both without removing content.
10. **Stability:** The capture harness waits for DOM readiness, network idle, and decoded images, then checks horizontal overflow before each screenshot.

## Release gate

The user explicitly approved the five corrected captures on August 1, 2026. The production media and implementation are cleared for the GitHub Pages release, subject to the automated release checks and live verification.
