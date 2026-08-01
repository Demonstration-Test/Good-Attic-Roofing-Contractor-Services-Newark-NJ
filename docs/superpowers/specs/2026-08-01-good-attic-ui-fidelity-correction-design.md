# Good Attic UI Fidelity Correction Design

**Status:** Approved in conversation on August 1, 2026

**Scope:** Visual correction of the existing static owner-review demo

**Acceptance baseline:** The five approved concept boards in `docs/design/concepts/`

## 1. Problem

The current implementation preserves the approved content and demo boundaries, but it does not preserve the approved visual experience. The procedural WebGL roof is materially simpler than the concept artwork, the desktop hero typography overwhelms the composition, the mobile hero loses the intended cinematic vertical sequence, the services and reviews fall below the expected viewport, and the request page lacks the detailed gutter rail and compact hierarchy shown in the concepts.

This correction treats the approved concept boards—not the current screenshots or the existing fidelity ledger—as the visual source of truth.

## 2. Approved Direction

Use a **reference-led responsive media system**:

- Generate dedicated decorative roofing and gutter artwork with Higgsfield, guided by the approved concepts.
- Produce distinct desktop-wide and mobile-tall masters rather than relying on one crop for every viewport.
- Render the generated artwork through an accessible responsive `<picture>` component with AVIF and WebP sources plus a safe fallback.
- Keep all business text, controls, reviews, form fields, notices, and technical labels in semantic HTML. Generated pixels never contain essential readable content.
- Add lightweight code-native rain, chalk-line, and technical-rule overlays for motion and responsiveness.
- Remove the production dependency on the simplified React Three Fiber roof scene. The static media composition becomes the primary visual, reducing GPU cost and making visual parity deterministic.

The generated artwork is decorative only. It may depict stylized roof planes, gutters, rain, water flow, technical markings, and material textures. It must not depict or imply a real customer property, completed job, damage assessment, worker, vehicle, testimonial, credential, or company proof.

## 3. Production Media Set

The minimum production set is:

| Asset | Intended composition | Target use |
| --- | --- | --- |
| `weatherline-hero-desktop` | Wide isometric roof edge, visible gutter channel, controlled rain, dark negative space for copy | Desktop and tablet homepage hero |
| `weatherline-hero-mobile` | Tall roof-and-gutter descent with strong lower water channel and clear upper text zone | Mobile homepage hero |
| `request-gutter-desktop` | Tall technical gutter section on an asphalt field | Desktop request information rail |
| `request-gutter-mobile` | Tall immersive roof edge and gutter path with a protected text zone | Mobile request introduction and prepared state |

If one generated master can serve two roles without compromising the approved compositions, a derived crop may replace a separate generation. Crops and conversions remain decorative derivatives of the approved master and are recorded in the media manifest.

Before integration, each master must be visually inspected for prohibited documentary cues and recorded in `docs/design/media-manifest.md`. The owner reviews the resulting desktop and mobile compositions before release.

## 4. Homepage Correction

### Hero

- Restore the approved asymmetric relationship between the editorial headline and the roof illustration.
- Keep `PROTECTION, RESTORED.` compact enough that the art remains a co-equal focal point at 1440 × 900.
- Restore visible gutter geometry, water direction, shingle/material depth, rain atmosphere, and restrained field-note linework.
- Preserve the existing approved copy and phone-first actions.
- On mobile, use a tall composition with an extended visual descent rather than compressing the scene into a shallow banner.
- Motion is limited to slow rain drift, a single chalk-line trace, and subtle depth movement. Reduced motion resolves immediately to the final artwork.

### Services and reviews

- Fit the complete six-item service ledger and the beginning of substantive review content within the approved 1440 × 1100 baseline composition.
- Replace generic icon-card behavior with technical open rows, numbered annotations, compact descriptions, and a continuous chalk/water path.
- Keep every service sourced from the existing six-item approved catalog.
- Render review cells as integrated ruled ledger panels, not detached generic cards.
- Do not truncate, rewrite, aggregate, or invent review content.

## 5. Request Correction

- Restore the warm form plane plus narrow dark technical rail shown in the desktop concept.
- Use denser but accessible field rhythm so the complete form context and footer relationship fit the 1440 × 1000 baseline.
- Place the decorative gutter section in the dark rail, with technical rules and flow marks that visually connect it to the form.
- Preserve the existing local-only request state machine and exact non-transmission language.
- On mobile, restore the tall immersive visual introduction and make the prepared summary prioritize service, callback preference, and contact context without implying delivery.
- Keep `Call now`, `Edit request`, and `Clear request` reachable without horizontal overflow or sticky-action obstruction.

## 6. Responsive Media Architecture

Create a small media component that owns source selection and fallback only. It accepts a visual role, decorative alt treatment, and layout class. Page components retain ownership of copy and actions.

Every production media URL must pass through the existing base-path helper so both root-local and GitHub Pages-prefixed builds resolve correctly. The component reserves its aspect ratio before decoding to prevent layout shift. If media cannot load, the section retains its asphalt/warm field, CSS linework, readable copy, and working controls without a broken-image icon.

The old WebGL quality-tier code may remain only if another route still consumes it; otherwise it and its tests should be removed as part of the correction. No unused 3D runtime should remain in the production client bundle.

## 7. Motion and Accessibility

- Generated media is hidden from the accessibility tree with empty alt text because it is decorative.
- Essential narrative and technical labels remain real text.
- Motion overlays never carry information independently.
- `prefers-reduced-motion: reduce` disables rain drift, parallax, tracing, and staggered entrances.
- Keyboard order, visible focus, minimum touch targets, semantic landmarks, and 200% zoom behavior remain mandatory.
- The mobile phone action must not cover request controls, notices, review copy, or footer links.

## 8. Measurable Fidelity Targets

Capture and compare these exact viewports:

1. Homepage hero at 1440 × 900
2. Homepage services/reviews at 1440 × 1100
3. Request page at 1440 × 1000
4. Homepage at 390 × 844
5. Request prepared state at 390 × 844

The correction passes visual review only when:

- The major section boundaries occur within 8% of the approved vertical positions.
- Hero headline width and height are within 10% of the concept proportions.
- The roof/gutter artwork occupies the same dominant region and reading direction as each concept.
- All six service rows and substantive review content appear in the desktop services/reviews baseline.
- The desktop request baseline includes both the form plane and a materially illustrated dark rail.
- Mobile compositions retain the long vertical roof/gutter narrative instead of collapsing into a short generic banner.
- Palette, typography hierarchy, squared controls, line density, and orange accent placement visibly match the approved system.
- No layout shift, broken asset, console error, network error, or horizontal overflow remains after media settles.

Pixel-perfect identity is not required because the artwork is regenerated and the interface remains responsive. Structural hierarchy, visual weight, section pacing, and atmospheric detail are required.

## 9. Testing Strategy

Write failing tests before production changes for:

- The responsive media component’s desktop/mobile source contract and base-path resolution
- Decorative alt behavior and intrinsic dimensions
- Removal of the homepage and prepared-state dependency on the generic roof fallback
- Presence of all six service ledger rows in server-rendered output
- Preservation of the request preview’s no-network and no-persistence behavior
- Reduced-motion overlay behavior

Then run the full unit suite, lint, type check, root-path static build, Pages-prefixed static build, deep-route checks, and browser QA at all five baseline viewports. Final visual review compares the new screenshots side by side with the approved concepts and records concrete results in a replacement fidelity ledger.

## 10. Release Boundary

This correction changes presentation only. The approved business facts, six-service allowlist, six-review allowlist, Newark-only location treatment, phone-first conversion, hours, and honest local request-preview boundary do not change.

Do not push or deploy the corrected release until the user has reviewed the final desktop and mobile screenshots and explicitly approves publication.
