---
name: Flying Promotion
description: A fly-posted hoarding, one message per bill, at street scale.
colors:
  green: "#8EE05A"
  amber: "#F0BC55"
  ink: "#060806"
  ink-soft: "#1C2719"
  paper: "#EEF7E6"
  white: "#FFFFFF"
  on-green: "#1D3310"
  on-ink: "#C3D1BA"
  error: "#A3210F"
typography:
  display:
    fontFamily: "Anybody, sans-serif"
    fontSize: "min(18cqw, 14.2svh, 11rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Anybody, sans-serif"
    fontSize: "clamp(2.75rem, 7.4vw, 6.75rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Anybody, sans-serif"
    fontSize: "clamp(2.1rem, 4.6vw, 4.25rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Schibsted Grotesk, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.375
  body:
    fontFamily: "Schibsted Grotesk, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Schibsted Grotesk, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.5
rounded:
  none: "0"
spacing:
  bill-gap: "12px"
  gutter: "16px"
  gutter-wide: "28px"
  bill-pad: "24px"
  bill-pad-wide: "36px"
  section: "96px"
  section-wide: "128px"
components:
  button-on-light:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.green}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "12px 24px"
    height: "52px"
  button-on-light-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  button-on-ink:
    backgroundColor: "{colors.green}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "12px 24px"
    height: "52px"
  button-on-ink-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  button-added:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  chip:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "8px 14px"
    height: "44px"
  chip-hover:
    backgroundColor: "{colors.green}"
  chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.green}"
  field:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.6rem 0"
    width: "100%"
  bill-green:
    backgroundColor: "{colors.green}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "{spacing.bill-pad-wide}"
  bill-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "{spacing.bill-pad-wide}"
  bill-amber:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "{spacing.bill-pad-wide}"
---

# Design System: Flying Promotion

## Overview

**Creative North Star: "The Poster Wall"**

The site is a black painted hoarding with bills pasted over it. Each bill carries one message in very heavy lettering, sized to be read from across a street. Bills overlap, tilt by a degree or less, run off the edges and show the creases and sheet joins of real pasted paper.

Colour comes in whole sheets, not accents: a bill is entirely green, amber, black or pale. Reading text is set in a plain grotesque so the lettering keeps all the character. Photographs are bills too, cropped to fill their sheet or framed in a pale paper border.

Motion follows the same material. Bills are brushed down from the top when they go up, and a sticker is slapped on when something is chosen. Nothing else on the page animates for show.

**Key Characteristics:**
- Flat sheets of saturated colour on a black painted ground
- Extra-bold variable lettering, stretched or squeezed to fit its bill
- Square cut edges, small tilts and overlapping sheets
- Crease texture over lettering, kept off reading copy and controls
- Two motions only: paste and stick

## Colors

Two brand colours, black and green, supported by amber and pale paper; every colour is used at full-sheet scale.

### Primary
- **Bill Green** (`green`): the main bill colour, lettering on black, buttons on black and selected stickers. It is a confirmed brand colour.

### Secondary
- **Paste Amber** (`amber`): the second bill colour, the current step in a sequence, text selection and the occasional emphasised phrase on black. It never competes with green for the main bill on a view.

### Neutral
- **Hoarding Black** (`ink`): the wall, the header, black bills, text on every light bill, and all rules and borders. It is a confirmed brand colour.
- **Unposted Board** (`ink-soft`): empty places on the wall, such as steps not reached, and the disabled button.
- **Pale Paper** (`paper`): a full-section ground, picture borders, body text on black and the usual hover fill.
- **Clean Sheet White** (`white`): bills that must read most clearly, such as the form.
- **Pressed Green** (`on-green`): secondary copy on green only.
- **Worn Sage** (`on-ink`): secondary copy on black and on Unposted Board.
- **Warning Red** (`error`): form error text and its border, on white.

### Named Rules
**The Whole Sheet Rule.** Colour a whole bill, with one ground colour per bill. Colour is not used for tinted panels, glows or gradient fills.

**The Swap Rule.** Hover swaps the ground and text colours for another pair from the palette. It does not fade, lift or add a shadow.

## Typography

**Display Font:** Anybody, variable width axis (with sans-serif)
**Body Font:** Schibsted Grotesk (with sans-serif)

**Character:** Anybody at extra-bold is the poster lettering, wide or condensed as the sheet needs. Schibsted Grotesk is quiet and does all the explaining.

### Hierarchy
- **Display** (800, container-sized, 1.02): the one main message, at 92% width. The size is capped by container width and viewport height; below 1024px the height cap goes and the ceiling is 9rem.
- **Headline** (800, fluid, 1.02): section headings. Balanced wrapping, usually over two or three lines.
- **Bill lettering** (800, from clamp(2.75rem, 6.4vw, 6rem) to clamp(3.25rem, 9vw, 8.25rem)): the title of a single bill, sized to fill its sheet rather than to a shared step.
- **Title** (800, fluid, 1.02): the heading of a detail that changes with a selection.
- **Lead** (400, 1.25rem, 1.375): the standard explanatory copy, held to 40–52 characters a line.
- **Body** (400, 1.0625rem, 1.5): supporting details and lists. Notes and captions go no smaller than 1rem.
- **Label** (600, 1.0625rem): buttons, navigation, list items and form labels, in sentence case. Form labels step up to 1.125rem.

### Named Rules
**The Stretch To Fit Rule.** Fit lettering to its bill with the width axis (`font-stretch`, 62% to 115% in use) before reducing its size. Long words are condensed; short ones run at normal width or wider.

**The Two Voices Rule.** Anybody is for lettering only: headings, bill titles, step names, the wordmark and menu items. Everything read as a sentence is Schibsted Grotesk.

## Layout

The page is full width with no maximum container. Side gutters are 16px, rising to 28px at 768px. Sections have 96px of vertical padding, rising to about 128px at 1024px; the wall shows between bills and between full-width sheets.

Bills sit on a 12-column grid at 1024px and above, in uneven spans (7 and 5, 5 and 7, 11 offset by one). Negative margins and stacking order make neighbours overlap by 12px to 64px. Below 1024px the overlaps go: bills stack in one column with 12px gaps, while small bills and picture groups stay two across.

Section openings pair a headline with a short lead on a 2:1 grid, both aligned to the bottom, and stack on small screens. Bill contents sit at the top and bottom of the sheet, leaving open colour between. Padding is 24px, rising to 36–40px at 640px.

The main breakpoint is 1024px; 640px and 768px only adjust padding and small groups. The sticky header is 64px tall and anchors stop 88px from the top.

### Named Rules
**The Clip Rule.** Sections holding tilted or bleeding bills use `overflow: clip`, not `hidden`. A hidden section can still be scrolled sideways by keyboard focus.

## Elevation & Depth

Depth is paper on a wall. Every bill carries the same soft shadow, and stacking order decides which sheet was pasted last. Creases and sheet joins supply the rest of the surface.

- **Creases:** a greyscale paper texture multiplied over the bill at 50% opacity, at least 1200px wide. Sheet-sized bills scale it to cover. Shift, flip or turn it on neighbouring bills so the same folds do not repeat.
- **Quiet creases:** 13% opacity, for pale bills people read or fill in.
- **Sheet joins:** a narrow vertical shade at intervals on large bills, drawn beneath the lettering. A horizontal join is added only where it crosses poster-size lettering.

### Shadow Vocabulary
- **Pasted** (`box-shadow: 0 1px 2px rgb(0 0 0 / 0.4), 0 14px 26px -8px rgb(0 0 0 / 0.65)`): every bill.
- **Main bill** (`box-shadow: 0 2px 4px rgb(0 0 0 / 0.5), 0 10px 44px 4px rgb(0 0 0 / 0.75)`): the one large bill that overlaps others, at 1024px and above.

### Named Rules
**The Crisp Copy Rule.** The crease layer sits at z-index 2. Reading copy and controls sit above it, in a positioned element at z-index 3 (`relative z-[3]`). Lettering stays below it and takes the creases.

## Shapes

Every edge is a straight cut with no radius: bills, buttons, chips, fields and pictures. Bills tilt between 0.35 and 1 degree, alternating direction; stickers tilt 1 to 3 degrees. Full-width sheets run slightly past both sides so that the tilt never shows a corner.

Borders are 2px solid black, on chips, fields and the added state. Pictures shown as prints have a pale paper border, 6px, or 10px at 1024px and above. Icons are limited to a plus and a check, drawn as 18px outlines with a 2.25 stroke.

## Components

### Buttons
Solid blocks of colour with plain verbs.
- **Shape:** square cut (0 radius), at least 52px tall, 12px by 24px padding, weight 600.
- **On light bills:** black with green text; on amber bills the text may be amber.
- **On black:** green with black text.
- **Hover / Focus:** colours swap over 160ms, usually to pale paper with black text; on white or pale bills, to green with black text. Focus is a 3px black outline with a 3px gap and a pale edge out to 9px, visible on every bill and on the wall.
- **Disabled:** Unposted Board with Worn Sage text.

### Add To Brief Toggle
A button with a plus icon and "Add to brief". When pressed it becomes a sticker: pale paper, 2px black border, tilted 3 degrees, a check icon and "On your brief". It plays the stick motion once. On picture and small colour bills the whole bill is the toggle, and the added sticker is green.

### Chips
- **Style:** white with a 2px black border, at least 44px tall, weight 600.
- **State:** selected chips are black with green text; hover on an unselected chip fills it green.

### Cards / Containers
Bills are the only container.
- **Corner Style:** square, untilted or tilted up to 1 degree.
- **Background:** green, amber, black, pale paper, white or a full-bleed photograph.
- **Shadow Strategy:** the Pasted shadow, always.
- **Border:** none, except the pale border on picture prints.
- **Internal Padding:** 24px, rising to 36–40px.
- **On photographs:** green lettering at the foot, over a black gradient covering the bottom half.

### Inputs / Fields
- **Style:** a 2px black underline on a transparent ground, 1.125rem text, with a visible label above. Placeholders are dark green-grey at full opacity.
- **Focus:** the underline thickens by 3px; there is no outline.
- **Error:** a boxed message in Warning Red with a 2px border. Success is a green panel with a display heading.

### Navigation
A sticky black bar, with the wordmark in green lettering and links in pale semibold text. Hover adds a 2px green underline. The brief button stays in the bar at every size and shows a count sticker once something is picked. Below 1024px the links move into a text "Menu" disclosure that opens a black panel of large green lettering.

### Format List
A vertical tab list set as lettering. The selected name widens to 115% and turns pale; the others are condensed to 70% in muted sage. The width change takes 500ms.

### Stage Run
A row of numbered bills. Passed steps are green, the current one is amber, and those ahead are empty boards. Alternate bills drop by 20px at 1024px and above.

### Motion
- **Paste:** a clip from the top over 900ms, staggered by 80–120ms between bills. It is used when a group of bills first appears or changes.
- **Stick:** scales down from 1.35 with a 9 degree turn and slight blur over 420ms. It is used on each pick.
- Both use `cubic-bezier(0.16, 1, 0.3, 1)` and run only when reduced motion is not requested.

## Do's and Don'ts

### Do:
- **Do** give each bill one message, set as large as the sheet allows.
- **Do** use the width axis to fit long words before making them smaller.
- **Do** place reading copy and controls above the crease layer with `relative z-[3]`.
- **Do** use quiet creases on any bill with a form or a lot of reading.
- **Do** vary the crease position, flip or turn between neighbouring bills.
- **Do** compress new pictures to WebP by hand and size them for their slot. `next/image` runs unoptimized here because sharp cannot load from this project path.
- **Do** state on the page that illustrative pictures are not client work.

### Don't:
- **Don't** round corners on bills, buttons, chips, fields or pictures.
- **Don't** tilt a bill by more than 1 degree; only stickers go further.
- **Don't** use `overflow: hidden` on a section with bleeding bills; use `overflow: clip`.
- **Don't** let a horizontal sheet join cross reading copy.
- **Don't** remove the green or the black, or replace either as the brand colour.
- **Don't** set sentences or form labels in Anybody.
