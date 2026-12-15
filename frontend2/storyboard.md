# storyboard.md — Byron Neaw Portfolio

## Site-wide Cinematic Grammar
- **Shell:** Full-width sections, content spine left-anchored at 5vw
- **Navigation:** Fixed, initially transparent → frosted glass on scroll
- **Framing:** Left-to-right reading axis. Right third is always breathing room or geometric element.
- **Density cadence:** Spectacle (Hero) → Statement (About) → Data (Skills) → Archive (Projects) → Void (Contact)
- **Atmosphere:** Near-silent. White dominates. Blue appears only as a signal — never decoration.
- **Motion:** Clip-path wipes (scanning), not fade-ups.

## Director Brief
**Visual thesis:** A machine intelligence observed through glass — precise, controlled, quietly alive.

**3 Signature Techniques → Web Translation:**
1. Extreme negative space → Sections breathe at 120–160px padding. Nothing crowds.
2. Geometric framing device → SVG grid panel anchored to right side of Hero. Thin ruled lines used as section dividers.
3. Reveal-through-analysis → Clip-path wipe (left to right) for key text. Scale-in for image/card elements. No generic fadeUp on headings.

## Page Scene Theses

### Hero — "The Test Room"
**Thesis:** A vast white room where the subject is introduced for the first time.
**Signature composition:** Name at bottom-left, massive. SVG neural grid panel at right 45%. Thin ruled line crossing full viewport at 38vh. IBM Plex Mono index label top-right: "00 / OVERVIEW".
**Entrance:** Grid fades in first (the room exists before the person). Then line draws left-to-right. Then name clips in staggered. Role fades last.

### About — "The Interview"
**Thesis:** Caleb reviews Nathan's file. Left side: the question (bold serif). Right side: the answer (profile + bio).
**Signature composition:** Split at 42/58. Thin vertical rule between them. Left holds one serif italic statement. Right holds photo placeholder + bio + role tag.
**Entrance:** Statement scales from 0.95 (scale-in). Right details stagger up (translate Y).

### Skills — "The Capability Assessment"
**Thesis:** A system manifest. Not bars. Not percentages. A clean inventory printed like a facility specification sheet.
**Signature composition:** Each category is a labeled row: mono category label | skills as inline tokens. Thin rule between categories. Accent blue on "primary" skills.
**Entrance:** Each row wipes in from left, staggered per category.

### Projects — "The Archive"
**Thesis:** Case files pulled from a drawer. Numbered, clinical, then revealing depth on interaction.
**Signature composition:** Numbered list (01–05). Each row: mono number | name | year | tags. Hover: left border becomes accent blue, description slides in below.
**Entrance:** Rows stagger in from opacity 0 with blur.

### Contact — "The Exit"
**Thesis:** The final frame. A door left open.
**Signature composition:** Near-empty. Large serif italic heading. Email below. Footer: mono copyright.
**Entrance:** Heading clips in. Email fades.

## Entrance Map (site-wide, 4 distinct types used)
1. **Clip wipe** — Hero name, section index labels
2. **Scale-in** — About statement, Hero grid element
3. **Row wipe** — Skills categories
4. **Blur-fade** — Project rows, Contact elements
