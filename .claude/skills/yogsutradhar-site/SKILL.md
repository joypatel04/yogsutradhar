---
name: yogsutradhar-site
description: Rules for building or editing any page of Jayraj Jadeja's Yogsutradhar website (copy, photos, Darkroom design system, motion). Use before adding a page, section, image or copy change in this repo.
---

# Yogsutradhar site — house rules

Design source: Paper file "Decor Studio — Brand & Product", page "Yoga Portfolio — The Light Room"
(artboards ★ Landing, ★ About, ★ Offerings, ★ Schedule, ★ Workshops, ★ Gallery). Build from Paper
values (get_jsx / get_computed_styles), never from screenshots.

## Copy rules (approved by Jayraj)
- Hero line stays **"Meditation through movement."** with the shloka तपस, स्वाध्याय, ईश्वर प्रणिधान.
- Never write "small group(s)".
- No fees/payment wording anywhere ("fees on WhatsApp", "no payment online", "pay directly").
  WhatsApp *booking* CTAs are fine.
- He is **not teaching online** right now: no online classes, tabs or "studio or online" copy.
- Only real facts: many teacher trainings in Rishikesh and Mysore — say "Trained in Rishikesh & Mysore" (never show hours or counts); in Mysore since 2023 under Acharya Vijay Kumar; Gokulam, Mysore.
  Never reuse old placeholder stats (12 years, 3500+, RYT 500, Goa).
- About headline: "From the Himalayas to Mysore." Section name: "Teachings".
- Schedule = fixed weekly list from `src/content/site.ts`, footer line "Schedule subject to change".
  No dated calendar.

## Photos
- Whole site is black & white. Ship **baked grayscale** files in `public/images/`; do not rely on CSS
  `filter: grayscale` for colour sources.
- Captions = asana name only (e.g. "Natarajasana"); teaching shots get a short description.
  No "Plate 09 —" numbering.
- Only the hero photo is graded (deeper shadows, sharpening, grain). Every other photo is plain
  grayscale with its original tones: ffmpeg `scale=min(2x display,iw):-2,format=gray`. Never add contrast.

## Design system (Darkroom) — tokens in `src/app/globals.css`
ink #0a0a0a · shadow #161616 · rule #2a2a2a · halide #8c8c8c · silver #bdbdba · contact #d9d9d6 ·
baryta #f3f2ee · safelight #c1121f (one use per page, max).
Display = Instrument Serif (second clause italic + halide). Body = Geist. Labels = Geist Mono caps (`.label`).

## Motion (`src/components/motion/`)
Use data attributes, don't hand-roll GSAP per section:
`data-reveal` (fade/rise) · `data-words` + `<Words>` (word rise) · `data-develop` (photo develops from
black) · `data-doorway` (scroll brighten) · `data-parallax`. Everything must stay off under
`prefers-reduced-motion`. Use `gsap.fromTo` with explicit end values (targets start hidden via
`.motion-pending`).
