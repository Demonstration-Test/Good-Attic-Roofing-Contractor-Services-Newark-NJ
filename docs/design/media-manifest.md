# Good Attic & Roofing Contractor Services Media Manifest

**Status:** Approved for implementation  
**Prepared:** August 1, 2026  
**Scope:** Owner-review demo visual concepts and planned production-media boundary

## Concept baselines

The built-in ImageGen tool produced each concept at a tool-native size with the approved target aspect ratio. The native files below are the proposed visual baselines. Browser implementation will be checked both at the target CSS viewport and against the native concept aspect ratio.

| Media ID | Filename | Native dimensions | Target viewport | Source | Intended surface | Desktop/mobile | Alt treatment | Documentary status | Rights status | Approval |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `CONCEPT-01` | `docs/design/concepts/concept-home-hero-desktop.png` | 1586 x 992 | 1440 x 900 | Built-in ImageGen, abstract UI concept | Homepage hero and next-section preview | Desktop | Design reference; never rendered on the public site | Clearly illustrative, non-documentary | Generated for this project | Approved |
| `CONCEPT-02` | `docs/design/concepts/concept-home-services-reviews-desktop.png` | 1435 x 1096 | 1440 x 1100 | Built-in ImageGen, abstract UI concept | Service navigator and review ledger | Desktop | Design reference; never rendered on the public site | Clearly illustrative, non-documentary | Generated for this project | Approved |
| `CONCEPT-03` | `docs/design/concepts/concept-request-desktop.png` | 1504 x 1046 | 1440 x 1000 | Built-in ImageGen, abstract UI concept | Request details state | Desktop | Design reference; never rendered on the public site | Clearly illustrative, non-documentary | Generated for this project | Approved |
| `CONCEPT-04` | `docs/design/concepts/concept-home-mobile.png` | 853 x 1844 | 390 x 844 | Built-in ImageGen, abstract UI concept | Mobile homepage hero and sticky call action | Mobile | Design reference; never rendered on the public site | Clearly illustrative, non-documentary | Generated for this project | Approved |
| `CONCEPT-05` | `docs/design/concepts/concept-request-mobile.png` | 853 x 1844 | 390 x 844 | Built-in ImageGen, abstract UI concept | Mobile prepared request state | Mobile | Design reference; never rendered on the public site | Clearly illustrative, non-documentary | Generated for this project | Approved |

## Visual inspection record

All five proposed baseline files were inspected with `view_image` at original resolution on August 1, 2026.

- Text and controls are readable enough to extract into code-native UI.
- Desktop and mobile concepts share the same palette, typography character, technical-line motif, squared control family, and open editorial container model.
- Roof, gutter, rain, and water visuals read as synthetic technical models rather than real properties or claimed work.
- No people, crews, customers, vehicles, real properties, damage, projects, before-and-after media, certifications, badges, statistics, manufacturer marks, or aggregate review claims appear.
- The desktop request concept shows a details step with a repeated no-send notice.
- The mobile request concept uses an open-circle line ending and warning treatment, not a success checkmark or confirmation state.

## Production-media boundary

No supplied company logo, project photography, team photography, vehicle imagery, property imagery, video, certification file, manufacturer asset, or documentary proof is available or approved for this demo.

The proposed production interface therefore uses:

- Code-native React Three Fiber geometry for abstract roof planes and rain particles
- Code-native SVG for the resolved roof contour, service diagrams, icons, and technical rules
- CSS for surface color, grain, and layout treatment
- Code-native text-only business name

The concept PNG files are design references only. They must not be placed in `public/`, displayed as UI, or represented as company work.

## Typography records

| ID | Family | Planned use | Delivery | License record | Approval |
| --- | --- | --- | --- | --- | --- |
| `FONT-01` | Teko, weights 500 and 600 | Display headings and condensed labels | Build-time bundled through `next/font`; no runtime font request | OFL-1.1 license text to be preserved with project dependency records | Approved |
| `FONT-02` | Public Sans, weights 400, 500, 600, and 700 | Body, controls, navigation, and form text | Build-time bundled through `next/font`; no runtime font request | OFL-1.1 license text to be preserved with project dependency records | Approved |

## Rejected material

The initial hero draft was rejected because its realistic shingles and siding could read as documentary project photography. It is not part of the workspace, approved concept set, media inventory, or implementation baseline.

## Approval effect

- If all five concepts and both font records are approved, record their IDs and native dimensions in `docs/design/concept-approval.md` and `docs/design/media-approval.md`, then commit the approved gate.
- If a concept is rejected, regenerate that complete standalone section/state in the same design system and keep implementation paused.
- No interface code begins while a required concept or font record remains pending.
