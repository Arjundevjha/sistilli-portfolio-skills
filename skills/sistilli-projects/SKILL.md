---
name: sistilli-projects
description: Use when selecting, framing, writing descriptions for, or implementing project cards on a developer portfolio to ensure proof of work and eliminate generic tutorial traps
---

# Sistilli Projects Architecture

## Overview
In Anthony Sistilli's evaluation rubric, projects are the primary vehicle for **Proof of Work**. Portfolios fail this section when they present an uncurated list of 10 generic tutorial apps or force recruiters into a GitHub repository catalog with zero live deployments.

---

## The 4 Project Invariants

### 1. The "Rule of 2–3" (Curate, Don't Hoard)
* **The Law**: Present **2 to 3 flagship projects** maximum. Quality, depth, and live traction obliterate quantity.
* **Kill the Tutorial Graveyard**:
  - Delete basic Todo lists, calculators, and weather apps fetching from open APIs.
  - Delete generic UI clones (Netflix, Spotify, Twitter) that have no real backend or unique business logic.
  - Delete school practicals or coursework assignments (e.g. *"MIT Machine Learning Practicals"*).
* **Anthony's Quote**: *"Having a todo app, a weather app, and a hangman game at the front of your portfolio screams complete newbie with no experience. Just because you built it in a course doesn't mean it goes on your portfolio."*

### 2. The Dual-Link Mandate (Every Card Needs Live Demo + Repo)
* Every flagship project card MUST provide two distinct outbound triggers:
  1. **Primary Trigger: "Live Working Demo"**: Links to the production deployment URL opening in a new tab (`target="_blank" rel="noopener noreferrer"`).
  2. **Secondary Trigger: "Source Code"**: Links to the clean, public GitHub repository.
* **The "Repo Catalog" Penalty**: If every project on the site only links to GitHub, recruiters will not clone your repo and install dependencies. They will close the tab.
* **Dead Links**: A live demo button that returns a Vercel 404 or expired Heroku dyno is an instant `-2.0 pt` penalty. If an app is spun down, link directly to an unedited video demo or the repo, never a broken link.

### 3. The 4-Part Project Description Formula
Structure every project narrative around engineering substance rather than feature lists:
1. **The Problem / Purpose**: What real problem does this solve, or what technical challenge does it tackle?
2. **The Architecture**: What is the actual stack and data flow (e.g. *"FastAPI microservice with Redis caching and PostgreSQL persistence"*), not just buzzwords?
3. **The Hard Engineering Hurdle**: What was the most difficult technical bug or architectural constraint solved (e.g. latency, race conditions, memory leaks, WebGL draw calls)?
4. **The Proof of Work Metric**: Live user count, GitHub star count, benchmark throughput, or test suite volume (e.g. *"791 unit tests, 10.00/10 Pylint score"*).

### 4. Meaningful Project Naming
* Never use generic placeholder names like *"Full Stack Product Tool"*, *"React Web App"*, or *"Machine Learning Project"*.
* Use functional, domain-specific names: *"Algorithmic Cryptography Engine"*, *"Symposium Concierge AI"*, *"Distributed Rate-Limiting Proxy"*.

---

## Project Card Specification Checklist
- [ ] Exactly 2–3 flagship projects displayed (all generic tutorial clones purged).
- [ ] Every project card features a working "Live Demo" URL opening in a new tab.
- [ ] Every project card links to a clean, active GitHub repository.
- [ ] Description follows the Problem → Architecture → Hardest Hurdle → Metrics formula.
- [ ] Concrete tech stack tags displayed (3–5 tags max).
- [ ] Screenshots are sharp, high-res 2x assets or crisp SVGs (no blurry 1x PNGs).
