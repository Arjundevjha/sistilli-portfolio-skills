---
name: sistilli-hero
description: Use when designing, writing, or refactoring the hero section of a developer portfolio to pass Anthony Sistilli's 10-second recruiter screening test
---

# Sistilli Hero Architecture

## Overview
The hero section is the single highest-leverage component on a developer portfolio. In Anthony Sistilli's review framework, a recruiter or hiring manager spends **10 to 20 seconds** before deciding whether to read further or close the tab.

A Tier S hero section must answer four questions instantly:
1. **Who are you?** (Real name, not an alias or anime avatar)
2. **What exact software discipline do you practice?** (Concrete role, not generalist buzzword soup)
3. **Where are you located?** (City, country, work authorization timezone anchor)
4. **Where is your resume?** (1-click new-tab PDF view)

---

## The 4 Hero Invariants

### 1. Concrete Role Definition (Kill the Generalist Inflation)
* **DON'T**: Claim 4 massive, disparate engineering fields (*"Systems Software, Generative AI Agentic Workflows, Applied Cryptography, Autonomous Robotics"*).
* **DON'T**: Use poetic or self-aggrandizing descriptors (*"Digital Alchemist"*, *"Code Visionary"*, *"Tech Enthusiast"*).
* **DO**: State your primary engineering discipline with 1–2 authentic specializations:
  - *"Full Stack Engineer (TypeScript, Next.js & PostgreSQL)"*
  - *"Backend & Systems Engineer (Go, Distributed Caching & Microservices)"*
  - *"Security Researcher & Systems Engineer (Applied Cryptography & CTF Tooling)"*

### 2. Geographic Location Anchor
* **Why**: Recruiters must instantly verify timezone alignment and legal employment eligibility.
* **Placement**: Directly above or beside the primary headline.
* **Format**: City, Country with a subtle status ping indicator:
  ```tsx
  <div className="flex items-center gap-2 mb-4">
    <span className="relative flex h-2 w-2">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
    </span>
    <span className="text-xs text-[#949BAC]">Available for roles · Singapore</span>
  </div>
  ```

### 3. The Triad CTA Cluster
The hero CTA row MUST include the **Resume Trigger** as a first-class citizen alongside project navigation and code archives:
1. **Button 1 (Primary Accent)**: `View Resume (PDF)` — opens `/resume.pdf` in a new tab (`target="_blank"`).
2. **Button 2 (Secondary Neutral)**: `Explore Flagship Work` — smooth scroll down to `#projects`.
3. **Button 3 (Icon / Ghost)**: `GitHub Archive` — links to GitHub profile (`target="_blank"`).

### 4. Zero Autotyper / Typewriter Effects
* **The Rule**: Never use dynamic typing or typewriter animations for hero text.
* **Anthony's Rationale**: *"Recruiters scan in 0.2 seconds. Making them wait 8 seconds for an animation to spell out words they could read in a fraction of a second is an instant L."*
* **Fix**: Use static, high-contrast, tightly-tracked typography.

---

## Hero Checklist Before Committing
- [ ] Name and primary role readable within 3 seconds.
- [ ] City and country explicitly stated above the fold.
- [ ] 1-click `View Resume (PDF)` button visible without scrolling.
- [ ] Zero typewriter effects or animated typing delays.
- [ ] Focus tags limited to 3–4 cohesive technologies (no generalist inflation).
- [ ] Minimum 44px tap target height for all CTA buttons on mobile.
