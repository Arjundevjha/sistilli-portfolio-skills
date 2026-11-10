"use client"

import React from "react"
import Link from "next/link"
import { ArrowDown, ArrowUpRight, FileText } from "lucide-react"

export function SistilliTierSHero() {
    return (
        <section className="relative min-h-[80vh] flex flex-col justify-center pt-28 pb-16 px-4">
            <div className="max-w-4xl mx-auto w-full">
                {/* 1. Location & Status Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#121620] border border-[#1C2230] mb-6">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span className="text-xs text-[#949BAC] tracking-tight">
                        Available for Software Engineering Roles · Singapore
                    </span>
                </div>

                {/* 2. Concrete, High-Impact Headline (Zero Generalist Inflation) */}
                <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-[#EDEDEB] leading-[1.08] mb-6 text-balance">
                    Building applied cryptography, systems software, and agentic workflows.
                </h1>

                {/* 3. Concise Subtext with Verified Context */}
                <p className="text-base sm:text-lg text-[#949BAC] max-w-2xl leading-relaxed mb-8">
                    Focused on mathematically verified cryptographic algorithms, low-latency microservices, and autonomous LLM orchestration pipelines.
                </p>

                {/* 4. Curated Core Disciplines (3-4 Max) */}
                <div className="flex flex-wrap items-center gap-2 mb-10">
                    {["Applied Cryptography", "Distributed Systems", "Agentic AI Pipelines", "CTF & Security"].map((tag) => (
                        <span
                            key={tag}
                            className="px-3 py-1 rounded-full bg-[#0E121A] border border-[#1C2230] text-xs text-[#EDEDEB]/80 font-medium"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                {/* 5. The Sistilli Triad CTA Row (Resume is Mandatory #1) */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <Link
                        href="/resume.pdf"
                        target="_blank"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#EDEDEB] text-[#090B0F] font-semibold text-sm hover:bg-white transition-all shadow-sm min-h-[46px]"
                    >
                        <FileText className="w-4 h-4 text-[#090B0F]" />
                        <span>View Resume (PDF)</span>
                        <ArrowUpRight className="w-4 h-4 text-[#090B0F]" />
                    </Link>

                    <Link
                        href="#projects"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#121620] hover:bg-[#1A2030] border border-[#1C2230] hover:border-white/20 text-[#EDEDEB] text-sm font-medium transition-all min-h-[46px]"
                    >
                        <span>Explore Flagship Work</span>
                        <ArrowDown className="w-4 h-4 text-[#949BAC]" />
                    </Link>

                    <Link
                        href="https://github.com/Arjundevjha"
                        target="_blank"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0E121A] hover:bg-[#151A24] border border-[#1C2230] hover:border-white/20 text-[#EDEDEB] text-sm font-medium transition-all min-h-[46px]"
                    >
                        <span>GitHub Archive</span>
                        <ArrowUpRight className="w-4 h-4 text-[#949BAC]" />
                    </Link>
                </div>
            </div>
        </section>
    )
}
