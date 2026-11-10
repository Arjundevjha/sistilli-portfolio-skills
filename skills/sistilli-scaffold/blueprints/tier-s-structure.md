# Tier S Portfolio Architecture Blueprint

Follow this structural blueprint for a guaranteed 28+ portfolio:

```tsx
// src/app/page.tsx
import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Projects } from "@/components/projects"
import { Capabilities } from "@/components/capabilities"
import { Experience } from "@/components/experience"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main className="min-h-screen bg-[#090B0F] text-[#EDEDEB] font-sans antialiased selection:bg-emerald-500/20 selection:text-emerald-300">
      <Navbar />
      <Hero />
      <Projects />
      <Capabilities />
      <Experience />
      <Footer />
    </main>
  )
}
```

### Component Responsibility Matrix
1. **`Navbar`**: Logo wordmark, `Projects`, `Stack`, `Experience`, `Contact`, plus prominent `Resume` pill.
2. **`Hero`**: Status badge (Location + availability), concrete headline, 1-click `View Resume (PDF)` button, `Explore Work`, and `GitHub Archive`.
3. **`Projects`**: Exactly 3 flagship systems, each with:
   - Live Demo URL (`target="_blank"`)
   - Source Code Repo URL (`target="_blank"`)
   - 4-part description (Problem, Stack, Hurdle, Metric)
   - Architecture diagram link
4. **`Capabilities`**: 4 systems categories with clean tag chips (zero percentage bars).
5. **`Experience`**: Real verified organizations, roles, deliverables, and metrics.
6. **`Footer`**: 1-click email copy with visual feedback, `mailto:`, LinkedIn, GitHub, and location anchor.
