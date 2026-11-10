---
name: sistilli-scaffold
description: Use when generating, scaffolding, or structuring a new developer portfolio project in Next.js, Tailwind CSS, and TypeScript guaranteed to meet Anthony Sistilli's Tier S (28+) standards
---

# Sistilli Portfolio Scaffolding

## Overview
Scaffolds a production-ready, high-performance developer portfolio repository pre-configured with all of Anthony Sistilli's Tier S requirements:
* **Instant 10s Hero Section** with location, role, and 1-click resume trigger.
* **Bento Card Project Grid** with working live demo buttons and source code links.
* **Swiss Typographic Minimalism** with Geist font, WCAG AAA contrast, and zero neon bloat.
* **Categorized Capability Chips** (strictly zero percentage bars).
* **Two-Mode Architecture Toggle** for optional 3D/interactive showcases.

---

## Directory Architecture

```
portfolio/
├── public/
│   ├── resume.pdf             # Pre-configured 1-click resume
│   └── og-image.png           # Social preview card
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Geist fonts, strict metadata, theme provider
│   │   ├── page.tsx           # Assembled single-page monograph
│   │   └── globals.css        # Swiss architectural dark tokens
│   ├── components/
│   │   ├── navbar.tsx         # Streamlined 4-item header + resume badge
│   │   ├── hero.tsx           # Location, role, triad CTA cluster
│   │   ├── projects.tsx       # 3 Flagship cards with live demos + repos
│   │   ├── capabilities.tsx   # Categorized tech chips (no percentage bars)
│   │   ├── experience.tsx     # Metrics-driven role accomplishments
│   │   └── footer.tsx         # 1-click copy email, mailto, socials
│   └── lib/
│       └── utils.ts           # Tailwind merge utility
└── tailwind.config.ts
```

---

## The 5 Scaffold Invariants

1. **Clean Route Footprint**: Page bundle initial JS size under `85 KB` (guarantees sub-second initial load).
2. **Zero Inlined 3D / Spline**: Heavy Three.js / WebGL scenes isolated in dynamic imports behind an explicit toggle button.
3. **Canonical Resume Route**: Always serves `/resume.pdf` with `target="_blank"`.
4. **Responsive Guardrails**: Mobile tap targets strictly 44px+ min-height; zero horizontal overflow.
5. **Pre-Audited for Tier S**: Running `sistilli-audit` against this scaffold out of the box yields **28.0+ / 30.0**.
