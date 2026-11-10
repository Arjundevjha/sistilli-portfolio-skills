---
name: sistilli-two-mode
description: Use when architecting, separating, or integrating 3D WebGL scenes, interactive games, or retro OS desktops into a developer portfolio without compromising 10-second recruiter screening
---

# Sistilli "Two-Mode" (Fun Side) Architecture

## Overview
How did Prasoon Mahawar jump from a 25.5 to the **only 30/30 in series history**? How did Sugith score **28.5**?

They solved the classic dilemma of developer portfolios:
* **The Dilemma**: Recruiters hate 30MB 3D models that hijack scroll and take 15 seconds to load. BUT engineers love showing off 3D graphics, games, and creative engineering.
* **The Solution**: The **"Two-Mode" Architecture**. 
  - **Mode 1 (Default)**: Instant, zero-bloat, 2D recruiter-friendly layout.
  - **Mode 2 (Opt-in)**: A prominent *"Get to the Fun Side"* or *"Enter 3D Engine"* toggle that loads the interactive playground.

---

## The 4 Two-Mode Invariants

### 1. Default to Speed & Scannability
* The root route (`/`) MUST load in under 1 second without downloading Three.js, Spline binaries, or large asset packs.
* Recruiters who want the 20-second scan get everything they need immediately: role, location, resume, project summaries, and contact links.

### 2. The Explicit "Fun Side" Toggle
* Provide an enticing, beautifully styled toggle button above the fold:
  ```tsx
  <button
    onClick={() => setInteractiveMode(true)}
    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-medium hover:bg-emerald-500/20 transition-all"
  >
    <Sparkles className="w-3.5 h-3.5" />
    <span>Switch to 3D Museum Experience</span>
  </button>
  ```

### 3. Dynamic Code Splitting
* Never load Three.js, Canvas, or sound files in the primary bundle.
* Use Next.js `dynamic()` with SSR disabled:
  ```tsx
  const InteractiveMuseum = dynamic(
    () => import("@/components/interactive-museum").then((mod) => mod.InteractiveMuseum),
    { ssr: false, loading: () => <LoadingSpinner /> }
  )
  ```

### 4. Preservation of Native Scroll
* Inside the interactive mode, do NOT hijack browser scrolling on the parent document.
* Contain 3D orbits and mouse interactions within an isolated canvas container or fullscreen modal overlay with a visible `[ESC] Exit to Clean View` button.

---

## Two-Mode Verification Checklist
- [ ] Initial page load has zero 3D bundle overhead (< 100 KB initial JS).
- [ ] Recruiter can access resume and project specs without ever opening 3D mode.
- [ ] 3D / interactive canvas dynamically loaded on-demand via `dynamic()`.
- [ ] Prominent, tactile toggle button visible on landing page.
- [ ] Easy 1-click exit back to clean 2D view available at all times.
- [ ] Native browser wheel scrolling strictly preserved.
