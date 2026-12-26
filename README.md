# Anthony Sistilli Portfolio Skills Suite (`sistilli-skills`)

> **The definitive agent skills suite and automated evaluation engine for building Anthony Sistilli–approved, Tier S developer portfolios.**  
> Calibrated against Anthony Sistilli's public dataset of **230+ stream reviews**, 14 video roast transcripts, and the official 30-point scoring formula.

[![License: MITNC-1.1](https://img.shields.io/badge/License-MITNC--1.1-red.svg)](https://github.com/the-shop/mitnc/blob/v1.1/LICENSE)
[![Skills Standard](https://img.shields.io/badge/AgentSkills.io-Compatible-blue.svg)](https://agentskills.io)
[![Dataset](https://img.shields.io/badge/Database-230%2B%20Portfolios-purple.svg)](data/sistilli_230_portfolios.json)
[![Starter Template](https://img.shields.io/badge/Starter%20Template-Tier%20S%20(30%2F30)-success.svg)](templates/starter-portfolio)

---

## Why This Suite Exists

Software engineer and content creator **Anthony Sistilli** (ex-Stripe/Intuit, tech educator, founder of *rib.gg*) has roasted and scored over 230 developer portfolios live on stream. His findings are consistent:

* **Hireability is the universal bottleneck**: The database average for Hireability is just **5.56 / 10.0**. Only **8.9%** of developers score 8.5 or higher.
* **The "Creativity Trap"**: Developers spend weeks building heavy 3D scenes (scoring 8–10 in Creativity) while forgetting basic recruiter essentials (scoring 2–4 in Hireability because their resume is missing or unlinked).
* **The 15-Second Rule**: Recruiters spend **10 to 20 seconds** on initial candidate screening. If they cannot identify your role, location, and obtain a 1-page PDF resume within 15 seconds, your portfolio fails.

`sistilli-skills` codifies Anthony's mental models, review patterns, and scoring rubrics into a modular repository of **8 Agent Skills**, an **automated CLI audit tool**, and a **pre-audited Tier S starter template**.

---

## The 8 Specialized Skills

```
skills/
├── sistilli-audit/      # The 30-point evaluation engine & deduction matrix
├── sistilli-hero/       # The 10-second recruiter gate & triad CTA cluster
├── sistilli-projects/   # The Rule of 2-3 flagships & dual-link mandate
├── sistilli-resume/     # Zero-friction 1-click PDF delivery & verification
├── sistilli-aesthetic/  # Swiss architectural dark mode & bento design tokens
├── sistilli-two-mode/   # Two-mode (Fun Side) architecture for 3D/games
├── sistilli-roast/      # Pre-submission stream roast simulation
└── sistilli-scaffold/   # Scaffolding engine for guaranteed Tier S codebases
```

### 1. [`sistilli-audit`](skills/sistilli-audit/SKILL.md)
* **Trigger**: *"Use when evaluating, scoring, or auditing a developer portfolio against Anthony Sistilli's 30-point rubric, predicting stream review feedback, or identifying recruiter friction."*
* **Capabilities**: Scores any portfolio codebase or URL out of 30 points across Hireability, Aesthetic, and Creativity. Identifies instant disqualifiers (missing resume, repo-only links, relative percentage bars).

### 2. [`sistilli-hero`](skills/sistilli-hero/SKILL.md)
* **Trigger**: *"Use when designing, writing, or refactoring the hero section of a developer portfolio to pass Anthony Sistilli's 10-second recruiter screening test."*
* **Capabilities**: Enforces clear role identity (eliminates generalist buzzwords), location anchoring, zero typewriter effects, and the mandatory **Triad CTA Row** (`View Resume (PDF)`, `Explore Work`, `GitHub Archive`).

### 3. [`sistilli-projects`](skills/sistilli-projects/SKILL.md)
* **Trigger**: *"Use when selecting, framing, writing descriptions for, or implementing project cards on a developer portfolio to ensure proof of work and eliminate generic tutorial traps."*
* **Capabilities**: Enforces the **Rule of 2–3 Flagships**, purges generic tutorial clones (Todo apps, weather widgets), and mandates dual outbound links (Live Working Demo + Clean Source Code).

### 4. [`sistilli-resume`](skills/sistilli-resume/SKILL.md)
* **Trigger**: *"Use when integrating, verifying, or formatting the resume delivery on a developer portfolio to eliminate recruiter friction."*
* **Capabilities**: Establishes zero-friction inline PDF preview in a new tab (`target="_blank"`), prevents forced download traps, and verifies portfolio-to-resume data alignment.

### 5. [`sistilli-aesthetic`](skills/sistilli-aesthetic/SKILL.md)
* **Trigger**: *"Use when styling, designing, or polishing typography, color contrast, bento layouts, and spatial rhythm of a developer portfolio to meet Anthony Sistilli's visual standards."*
* **Capabilities**: Implements Swiss architectural minimalism, Geist/Inter typography with `max-w-2xl` line-length constraints, WCAG AA/AAA contrast, and eliminates relative skill percentage meters.

### 6. [`sistilli-two-mode`](skills/sistilli-two-mode/SKILL.md)
* **Trigger**: *"Use when architecting, separating, or integrating 3D WebGL scenes, interactive games, or retro OS desktops into a developer portfolio without compromising 10-second recruiter screening."*
* **Capabilities**: Replicates Prasoon Mahawar's 30/30 architecture—fast 2D recruiter view by default, paired with a prominent *"Enter Fun Side"* toggle for interactive 3D WebGL scenes or desktop OS mockups.

### 7. [`sistilli-roast`](skills/sistilli-roast/SKILL.md)
* **Trigger**: *"Use when running a brutal pre-submission roast simulation on a developer portfolio to stress-test claims, expose junior ego traps, and identify disqualifying anti-patterns."*
* **Capabilities**: Simulates Anthony's skeptical livestream reaction to catch inflated titles (*"FAANG in a trench coat"*), high school report cards, unskippable cutscenes, and template leftovers.

### 8. [`sistilli-scaffold`](skills/sistilli-scaffold/SKILL.md)
* **Trigger**: *"Use when generating, scaffolding, or structuring a new developer portfolio project in Next.js, Tailwind CSS, and TypeScript guaranteed to meet Anthony Sistilli's Tier S (28+) standards."*
* **Capabilities**: Scaffolds a complete, high-performance portfolio repository pre-audited at 28.0+ / 30.0.

---

## Automated CLI Tool

The repository includes a standalone CLI and automated audit engine.

```bash
# 1. Audit a local portfolio folder
npx sistilli audit ./my-portfolio

# 2. Simulate an unfiltered livestream roast
npx sistilli roast ./my-portfolio

# 3. View benchmark statistics from Anthony's 230+ portfolio dataset
npx sistilli stats
```

### Python Direct Execution
```bash
python3 scripts/audit.py /path/to/portfolio
```

---

## Dataset & Benchmarks

The suite is grounded in the official tracking spreadsheet from Anthony's livestreams ([`data/sistilli_230_portfolios.json`](data/sistilli_230_portfolios.json)):

| Metric | Hireability (/10) | Aesthetic (/10) | Creativity (/10) | Total Score (/30) |
| :--- | :---: | :---: | :---: | :---: |
| **Mean** | **5.56** | **6.05** | **6.63** | **18.27** |
| **Median** | **6.00** | **6.00** | **6.50** | **18.50** |
| **Minimum** | 0.0 | 0.0 | 0.0 | 5.0 |
| **Maximum** | 10.0 | 10.0 | 10.0 | **30.0** |

### Tier Breakdown
* **Tier S (27.0 – 30.0)**: 11 portfolios (4.9%) — *The Elite Benchmark*
* **Tier A (23.0 – 26.5)**: 33 portfolios (14.7%) — *Strong Candidates*
* **Tier B (18.0 – 22.5)**: 79 portfolios (35.1%) — *Average / Passable*
* **Tier C (13.0 – 17.5)**: 74 portfolios (32.9%) — *High Friction*
* **Tier F (< 13.0)**: 28 portfolios (12.4%) — *Roast Material*

---

## Pre-Audited Starter Template

Looking to build a portfolio from scratch? Use the pre-configured starter kit:

```bash
cd templates/starter-portfolio
npm install
npm run dev
```

Out of the box, `audit.py` awards this starter kit **30.0 / 30.0 (Tier S)**:
* 1-Click native PDF resume delivery at `/resume.pdf`.
* 3 Flagship cards with live demo triggers and GitHub source links.
* Swiss architectural dark palette with Geist typography.
* Zero percentage bars, zero autotypers, zero audio bloat.

---

## Installing into AI Coding Agents

### Antigravity / Gemini CLI
Symlink or copy the skills into your skills directory:
```bash
cp -r skills/* ~/.gemini/config/skills/
```

### Claude Code
```bash
cp -r skills/* ~/.claude/skills/
```

### Universal Agent Skills Standard (`~/.agents/skills/`)
```bash
mkdir -p ~/.agents/skills
cp -r skills/* ~/.agents/skills/
```

---

## License
MIT © [Antigravity Engineering](LICENSE)
