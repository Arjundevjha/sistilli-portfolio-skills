---
name: sistilli-audit
description: Use when evaluating, scoring, or auditing a developer portfolio against Anthony Sistilli's 30-point rubric, predicting stream review feedback, or identifying recruiter friction
---

# Sistilli Portfolio Audit

## Overview
Evaluates a developer portfolio website or local codebase using Anthony Sistilli's exact 30-point evaluation rubric (Hireability /10, Aesthetic /10, Creativity /10) calibrated against his public dataset of 230+ stream reviews.

## The 30-Point Scoring Engine

```
Total Score (Max 30) = Hireability (10) + Aesthetic (10) + Creativity (10)
```

### Benchmark Score Tiers
* **Tier S (27.0 – 30.0)**: Elite, Streamer Favorite. Top 4.9% of submissions. Flawless hireability, high craft, zero recruiter friction.
* **Tier A (23.0 – 26.5)**: Strong Candidate. Top 15%. Immediately hireable, polished visuals, minor nitpicks.
* **Tier B (18.0 – 22.5)**: Average / Passable. Median zone (50%). Decent design but suffers from clutter, vague role definition, or generic projects.
* **Tier C (13.0 – 17.5)**: High Friction / Below Average. Missing resume, no live working demos, information bloat, or homework assignments.
* **Tier F (< 13.0)**: Stream Roast Material. Broken links, audio popups, unscrollable layouts, blinding contrast, or meaningless skill percentage bars.

---

## The Audit Procedure

Run through this 4-step checklist when auditing any portfolio:

### Step 1: The 15-Second Recruiter Screening (Hireability /10)
1. **Hero Identity & Location**:
   - Does the hero immediately state the exact discipline (e.g. *"Full Stack Engineer"*, *"Backend Go Developer"*), NOT poetic buzzwords (*"Digital Craftsman"* or *"Code Alchemist"*)?
   - Is geographic location (City, Country) visible above the fold?
2. **Resume Accessibility**:
   - Is there a direct 1-click button opening a 1-page PDF in a new browser tab?
   - **Penalty**: If NO resume link exists, cap Hireability at `4.0/10` max.
3. **Proof of Work & Project Demos**:
   - Do projects have **live working web deployment links** opening in a new tab (`target="_blank"`)?
   - **Penalty**: If ALL project links lead to GitHub repositories with zero live web apps, deduct `-2.0 pts`.
   - Are there generic tutorial clones (Todo apps, basic weather widgets, calculators) or school homework? Deduct `-1.0 pt` per generic tutorial.
4. **Professional Contact Channels**:
   - Is there a direct `mailto:` link, 1-click email copy, active GitHub profile, and LinkedIn?

### Step 2: Aesthetic & Visual Scannability (Aesthetic /10)
1. **Typography & Line Length**:
   - Are paragraph widths capped (`max-w-2xl` or 65–75 characters)?
   - Are headings hierarchically proportional with tight letter-spacing (`tracking-tight`)?
   - Are tabular figures (`tabular-nums`) used for metrics and numbers?
2. **Color Calibration & Contrast**:
   - Does text meet WCAG AA standards (minimum 4.5:1 contrast)?
   - Is there visual depth between the canvas (`#090B0F`) and elevated surface cards (`#0E121A`)?
   - Is neon bloom / fluorescent glare absent?
3. **Information Density & Scroll Fatigue**:
   - Is the page free of bloated vertical scrolling?
   - Are high school report cards, elementary hobbies, or unverified certificates absent from prime sections?
4. **Navigation**:
   - Does the navbar stay concise (3–5 items max)? Avoid crowded 7+ item headers.

### Step 3: Creativity & Interactive Engineering (Creativity /10)
1. **Substantive Craft vs Surface Slop**:
   - Does the site feature authentic engineering (interactive terminals, WebGL engines, playable micro-apps, verified test suites)?
   - **The Photo Gallery Trap**: If the site claims 3D or mobile expertise but only displays static PNG screenshots inside modal popups, score Creativity no higher than `6.0/10`.
2. **Delight & Micro-Interactions**:
   - Are hover states tactile and non-intrusive?
   - Are there clever touches (phonetic name pronunciation guide, easter eggs, theme toggles)?
3. **The Two-Mode Pattern**:
   - If heavy 3D or canvas elements exist, are they placed behind a toggle button (*"Switch to Fun Side"*) while keeping the default view fast and recruiter-friendly?

### Step 4: The Instant Deduction Sweep
Apply immediate deductions for any detected anti-pattern:
* **Relative Skill Bars** (*"80% React, 65% DSA"*): `-2.0 pts`
* **Slow Typewriter Text Effect**: `-1.5 pts`
* **Background Audio Prompt / Autoplay**: `-3.0 pts`
* **Dead 404 Links on Project Demos**: `-2.0 pts`
* **Scroll Hijacking / Broken Native Scroll**: `-2.5 pts`
* **Links Opening in the Same Tab**: `-1.0 pt`
* **Boilerplate Template Leftovers** (`portfolio.dev`, default lorem ipsum): `-3.0 pts`

---

## Output Template

Generate audit reports following this markdown structure:

```markdown
### Sistilli Portfolio Scorecard
* **Hireability**: X.X / 10.0 (Reasoning)
* **Aesthetic**: X.X / 10.0 (Reasoning)
* **Creativity**: X.X / 10.0 (Reasoning)
* **TOTAL SCORE**: XX.X / 30.0 [Tier X]

#### Stream Reaction (Simulated)
> "[Authentic Anthony Sistilli reaction quote]"

#### Key Friction Points
1. [Issue 1]
2. [Issue 2]

#### The Path to Tier S (28.5+)
* [Actionable Step 1]
* [Actionable Step 2]
```
