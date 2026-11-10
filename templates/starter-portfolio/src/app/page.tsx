import React from "react"
import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Projects } from "@/components/projects"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#090B0F] text-[#EDEDEB] font-sans antialiased selection:bg-emerald-500/20 selection:text-emerald-300">
      <Navbar />
      <Hero />
      <Projects />
      <Footer />
    </main>
  )
}
