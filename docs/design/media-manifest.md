# Good Attic & Roofing Contractor Services Media Manifest

**Status:** Approved concepts; corrected production derivatives awaiting final visual approval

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

The corrected production interface uses:

- Higgsfield-generated abstract roof, gutter, rain, water-path, and technical-field artwork
- Responsive AVIF and WebP derivatives selected through semantic `<picture>` elements
- Code-native SVG and CSS for service diagrams, icons, technical rules, rain drift, and the chalk-line journey
- Code-native text-only business name, headings, reviews, notices, and controls

The concept PNG files are design references only. They must not be placed in `public/`, displayed as UI, or represented as company work.

## Corrected production artwork

All accepted masters were generated on August 1, 2026 from an approved concept reference. They were inspected at original resolution before conversion. The generated sources remain in `docs/design/generated/`; only optimized derivatives are served publicly.

| Media ID | Source and job | Native dimensions | Public derivatives | Intended surface | Alt treatment | Documentary status | Approval |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `PROD-01` | `higgsfield-weatherline-hero-desktop.png`; Higgsfield Nano Banana Pro job `45cbce10-ad27-4066-aed4-3829be6b3260` | 2752 x 1536 | `weatherline-hero-desktop.avif/.webp`, 2560 x 1440 | Desktop/tablet homepage hero | Empty alt; decorative | Abstract technical roof and gutter plate; no property, people, damage, or proof | Pending final screenshot approval |
| `PROD-02` | `higgsfield-weatherline-hero-mobile.png`; Higgsfield Nano Banana Pro job `123d7dab-4c84-45d2-abb8-1e019fda8906` | 1536 x 2752 | `weatherline-hero-mobile.avif/.webp`, 1440 x 2560; also the derived `request-gutter-mobile.avif/.webp` | Mobile homepage and prepared-request visual field | Empty alt; decorative | Abstract technical roof and gutter plate; no property, people, damage, or proof | Pending final screenshot approval |
| `PROD-03` | `higgsfield-request-gutter-desktop.png`; Higgsfield Seedream 4.5 job `eee5e8cb-7c28-45b2-85d9-ff095285a717` | 1440 x 2560 | Cropped `request-gutter-desktop.avif/.webp`, 900 x 1800 | Desktop request information rail | Empty alt; decorative | Technical gutter cutaway; no property, people, damage, or proof | Pending final screenshot approval |

`PROD-02` is reused for the mobile request state because the dedicated request-mobile generation introduced an identifiable facade and was rejected. Reusing the approved abstract mobile master preserves consistency and avoids documentary cues.

## Typography records

| ID | Family | Planned use | Delivery | License record | Approval |
| --- | --- | --- | --- | --- | --- |
| `FONT-01` | Teko, weights 500 and 600 | Display headings and condensed labels | Build-time bundled through `next/font`; no runtime font request | OFL-1.1 license text to be preserved with project dependency records | Approved |
| `FONT-02` | Public Sans, weights 400, 500, 600, and 700 | Body, controls, navigation, and form text | Build-time bundled through `next/font`; no runtime font request | OFL-1.1 license text to be preserved with project dependency records | Approved |

## Rejected material

The initial hero draft was rejected because its realistic shingles and siding could read as documentary project photography. It is not part of the workspace, approved concept set, media inventory, or implementation baseline.

Three Higgsfield correction outputs were also rejected and removed from the workspace:

- Seedream desktop hero job `ce197ddc-565f-4e3f-b0c0-3abcde00681e` introduced a bright split presentation-board field instead of a full-bleed dark composition.
- Seedream mobile hero job `00868bf4-2d64-4460-a044-df9e94ccff7d` introduced a rounded poster/product frame on a bright background.
- Seedream mobile request job `482a9794-252f-4c55-aa4d-c48f791c953f` introduced an identifiable house facade and was not eligible for public use.

## Approval effect

- If all five concepts and both font records are approved, record their IDs and native dimensions in `docs/design/concept-approval.md` and `docs/design/media-approval.md`, then commit the approved gate.
- If a concept is rejected, regenerate that complete standalone section/state in the same design system and keep implementation paused.
- No interface code begins while a required concept or font record remains pending.
