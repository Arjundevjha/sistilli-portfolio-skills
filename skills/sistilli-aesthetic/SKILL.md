---
name: sistilli-aesthetic
description: Use when styling, designing, or polishing typography, color contrast, bento layouts, and spatial rhythm of a developer portfolio to meet Anthony Sistilli's visual standards
---

# Sistilli Aesthetic & Visual Standards

## Overview
Anthony Sistilli evaluates hundreds of portfolios where developers either completely disregard visual design (creating unreadable, blinding pages) or overcompensate with garish neon cyber-slop. 

A Tier S aesthetic follows **Swiss architectural minimalism** (championed by Ted Awf, Duy Le, and Andrija): disciplined typography, strict line-length constraints, generous negative space, and deep dark-mode surface elevation.

---

## The 5 Aesthetic Invariants

### 1. The Typographic Rules
* **Font Family**: Use high-craft geometric or grotesque sans-serifs (Geist, Inter, SF Pro).
* **Headings**: Tight tracking (`tracking-tight` or `-0.025em`) with proportional leading (`leading-[1.08]`).
* **Line-Length Cap**: Paragraph text MUST be capped between 55 and 75 characters (`max-w-2xl` or `max-w-prose`). Never let text stretch 2000px wide across ultrawide monitors.
* **Numbers & Metrics**: Always enforce tabular numbers (`tabular-nums`) for grades, dates, and metrics so numbers align vertically.

### 2. The Color System (Kill the Neon Slop)
* **Canvas**: Deep architectural obsidian/charcoal (`#090B0F` or `#0B0D13`), never flat `#000000` or washed out `#222222`.
* **Surfaces**: Subtle card elevation (`#0E121A` to `#141824`).
* **Borders**: Translucent hairline borders (`border-white/[0.08]` or `#1C2230`).
* **Accents**: Muted jewel tones (emerald `#10B981`, titanium `#EDEDEB`, amber `#F59E0B`). Zero fluorescent neon green (`#00FF00`) or saturated purple glows.
* **Contrast**: All body text must pass WCAG AA (minimum 4.5:1 contrast against surface).

### 3. Bento-Grid Spatial Rhythm
* Emulate the clean card grid layout popularized by Ted Awf:
  - 1 large anchor card for primary flagship work.
  - 2 compact cards for technical capabilities and verified credentials.
  - 1 timeline card for awards and competitions.
* **Padding Rhythm**: Consistent 8px scale: `p-4 sm:p-6 md:p-8`.

### 4. Zero Meaningless Skill Bars
* **The Rule**: Never use progress bars, radial gauges, or percentage meters (*"React 85%, Docker 70%"*).
* **The Fix**: Group technologies into categorical tag clusters (*Languages, Frameworks, Systems & Cloud, Security Tools*) without numbers.

### 5. Elimination of Monolithic Vertical Bloat
* Avoid creating 7+ massive stacked vertical sections that turn a portfolio into a novel.
* If a section does not directly support software engineering capability (e.g. secondary school O-Level grades or middle school hobbies), remove it.

---

## Aesthetic Audit Checklist
- [ ] Body line lengths strictly capped at `max-w-2xl` (zero 2000px ultrawide text stretch).
- [ ] Zero relative skill percentage bars or progress meters.
- [ ] Text meets WCAG AA contrast against backgrounds.
- [ ] No unedited Comic Sans, decorative script, or unreadable novelty fonts.
- [ ] Translucent hairline borders (`#1C2230`) separating surface elevations.
- [ ] Tabular numerals (`tabular-nums`) applied to numerical stats and dates.
- [ ] Navbar kept compact (3 to 5 items max).
