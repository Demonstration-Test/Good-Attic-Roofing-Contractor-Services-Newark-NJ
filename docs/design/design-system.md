# Weatherline Design System

## Visual premise

Weatherline moves from dark exposure to warm, ordered protection. Abstract roof planes, a chalk-orange contour, rain-blue technical rules, and open editorial bands form the reusable visual language. No decorative element is documentary company proof.

## Color lock

| Token | Value | Role |
| --- | --- | --- |
| Asphalt | `#101417` | Primary dark field |
| Asphalt deep | `#080C0E` | Header and footer depth |
| Rain | `#526B78` | Secondary copy and technical linework |
| Galvanized | `#AEB8B8` | Dark-field muted text |
| Dry | `#F2EBDD` | Warm light section background |
| Paper | `#FFFDF8` | High-contrast copy and light surfaces |
| Chalk | `#F0642D` | Primary action and tracing motif |
| Chalk dark | `#C94616` | Hover and light-field accessible accent |

The approved warm background is intentional and must not become white or gray. The dark field must remain near-black rather than navy.

## Typography

- Display: Teko 500/600, uppercase, compact line height, restrained positive tracking.
- Body and controls: Public Sans 400/500/600/700.
- Hero: approximately 86-168 CSS pixels depending on viewport.
- Section headings: approximately 56-104 CSS pixels.
- Control labels: Teko 18-24 CSS pixels with deliberate tracking.
- Body copy: 16-22 CSS pixels depending on role.

## Container model

- Full-bleed dark and warm bands.
- One shared responsive gutter: `clamp(1.25rem, 4.5vw, 5rem)`.
- Maximum content width: 90rem.
- Service content uses open horizontal ledger rows, never cards.
- Reviews use ruled ledger cells integrated into the dark field.
- Request content uses one warm form plane and one dark information rail.

## Controls

- Squared geometry with no pill buttons.
- Primary CTA: chalk background, white text.
- Secondary dark-field CTA: transparent asphalt with galvanized border.
- Minimum interactive height: 48 CSS pixels; primary actions target 59 CSS pixels.
- Focus: visible 3-pixel warm highlight with 4-pixel offset.
- Arrow icons: 24 x 24 viewBox, 1.8-pixel round stroke.

## Motion

- Hero chalk contour draws once on entrance.
- Rain field drifts slowly and pauses in reduced motion.
- Hover motion is limited to a two-pixel lift or line reveal.
- Reduced-motion mode resolves every contour immediately and removes smooth scrolling.

## Above-the-fold copy lock

- `GOOD ATTIC & ROOFING CONTRACTOR SERVICES`
- `SERVICES`
- `REVIEWS`
- `REQUEST`
- `(973) 582-7466`
- `PROTECTION, RESTORED.`
- `Roofing, gutter cleaning, attic insulation, air-duct and dryer-vent cleaning, chimney repair, and attic-fan work in Newark, New Jersey.`
- `CALL (973) 582-7466`
- `PREPARE A SERVICE REQUEST`
- `8 AM–8 PM EVERY DAY`
- `CHOOSE YOUR CONCERN`

## Media boundary

The approved concept PNGs are the visual acceptance baseline and remain reference-only. Production artwork may use approved Higgsfield-generated responsive media for abstract roof planes, gutters, rain, water paths, material textures, and lighting fields, with SVG and CSS overlays for responsive technical detail and motion. Essential copy and controls remain code-native and accessible. There are no public project photographs, people, vehicles, identifiable properties, damage images, certification marks, manufacturer assets, or generated imagery presented as company proof.
