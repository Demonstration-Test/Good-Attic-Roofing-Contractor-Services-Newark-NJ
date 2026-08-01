# Visual fidelity ledger — 2026-08-01

This ledger compares the approved Weatherline concepts with the final static demo captures. The concepts establish composition and art direction; the implementation remains governed by the approved business-content and honest-demo boundaries.

## Home hero — desktop

- **Reference:** `concepts/concept-home-hero-desktop.png`
- **Final capture:** `qa/home-desktop-1440x900.png`
- **Matched:** dark weather field, oversized Teko headline, orange phone action, outlined request action, daily hours, roof/gutter linework, and a first-viewport preview of the warm service section.
- **Responsive and motion behavior:** the animated scene enhances the same SVG-backed composition only when capability and motion preferences allow it. The static SVG remains complete without WebGL or JavaScript.
- **Intentional difference:** the implemented roof is a simpler generated geometric assembly than the illustrative concept. This keeps the asset decorative, responsive, and rights-safe while retaining the approved visual language.
- **Result:** accepted after reducing the hero height and aligning the next-section reveal with the concept.

## Services and reviews — desktop

- **Reference:** `concepts/concept-home-services-reviews-desktop.png`
- **Final capture:** `qa/home-services-reviews-desktop-1440x1100.png`
- **Matched:** warm service ledger, numbered rows, technical line icons, orange/blue-gray drafting accents, dark review transition, and the same section order.
- **Content check:** all and only the six evidenced services are present. Reviews are sourced from the supplied review record; no review, rating, or service claim was invented.
- **Intentional difference:** the final capture shows the review-section heading at the fold instead of two full review cards. The six real service names have materially different line lengths, so preserving readable type and row rhythm takes precedence over compressing the content to the concept's sample density.
- **Result:** accepted after tightening desktop row height and section padding while leaving the mobile row targets comfortably tappable.

## Request details — desktop

- **Reference:** `concepts/concept-request-desktop.png`
- **Final capture:** `qa/request-details-desktop-1440x1000.png`
- **Matched:** warm form field, dark phone rail, single-line page title, prominent no-send notice, three-step progress line, two-column controls, compact labels, orange focus treatment, and call-hours hierarchy.
- **Content check:** the demo explicitly says nothing is sent or scheduled. There is no form submission, appointment confirmation, network transmission, or persistence.
- **Intentional difference:** the final field labels use the approved plain-language content contract and display realistic locally entered values. The right rail uses the reusable roof-line background rather than a separate gutter illustration.
- **Result:** accepted after compressing the progress and control spacing so the complete action row fits within the 1440 × 1000 comparison viewport. Measured horizontal overflow: none.

## Home hero — mobile

- **Reference:** `concepts/concept-home-mobile.png`
- **Final capture:** `qa/home-mobile-390x844.png`
- **Matched:** compact two-line brand, menu control, large two-line protection headline, service summary, outlined request action, hours, roof edge, warm next-section preview, and fixed orange phone rail.
- **Responsive behavior:** desktop navigation collapses, type and art crop without horizontal overflow, and the phone action stays directly reachable.
- **Intentional difference:** the shorter real-device viewport reveals less of the roof/gutter drawing than the tall concept board. The heading and primary actions remain in the first viewport.
- **Result:** accepted at 390 × 844 and independently audited at 320 CSS pixels.

## Prepared request — mobile

- **Reference:** `concepts/concept-request-mobile.png`
- **Final capture:** `qa/request-mobile-prepared-390x844.png`
- **Matched:** dark roof hero, exact no-send/no-schedule outcome, warm request ledger, strong `Your request` heading, and persistent orange phone rail.
- **Content check:** the prepared state includes the locally entered service and contact details. It does not imply delivery, booking, or confirmation; the user must call to make contact.
- **Intentional difference:** the final first viewport shows more of the real six-row request ledger instead of compressing it into three conceptual rows. Edit, clear, hours, and the repeated demo notice remain below in the same page flow.
- **Result:** accepted after reducing the mobile prepared heading so it resolves cleanly above the warm summary without clipping or horizontal overflow.

## Accessibility and capability verification

- The in-app browser on this workstation exposes no WebGL, so visual inspection exercised the designed static SVG quality tier with zero canvases.
- An automated reduced-motion run confirmed the static tier and zero canvases when `prefers-reduced-motion: reduce` is active.
- Keyboard skip focus, 320px layout, a 720px-wide 200% reflow equivalent, JavaScript-disabled request content, local links/assets, and console/network cleanliness are covered by the browser and static audits.
