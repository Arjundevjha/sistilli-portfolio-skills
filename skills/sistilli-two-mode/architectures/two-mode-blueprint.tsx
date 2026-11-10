"use client"

import React, { useState } from "react"
import dynamic from "next/dynamic"
import { Sparkles, X, Layout } from "lucide-react"

// Lazy-load the heavy interactive 3D WebGL engine on demand
const Interactive3DPlayground = dynamic(
  () => import("./interactive-3d-scene").then((m) => m.Interactive3DScene),
  {
    ssr: false,
    loading: () => (
      <div className="fixed inset-0 z-50 bg-[#090B0F] flex items-center justify-center">
        <div className="text-center font-mono text-xs text-[#949BAC]">
          <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <span>Spinning up WebGL Spatial Engine...</span>
        </div>
      </div>
    ),
  }
)

export function TwoModeController({ children }: { children: React.ReactNode }) {
  const [funSideActive, setFunSideActive] = useState(false)

  return (
    <>
      {/* 1. Persistent Mode Toggle Bar in Clean 2D View */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setFunSideActive(true)}
          className="group flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#0E121A] hover:bg-[#141824] border border-emerald-500/30 hover:border-emerald-500/60 shadow-[0_10px_30px_rgba(0,0,0,0.8)] transition-all duration-200"
          aria-label="Enter interactive 3D mode"
        >
          <Sparkles className="w-4 h-4 text-emerald-400 group-hover:rotate-12 transition-transform" />
          <span className="text-xs font-semibold text-[#EDEDEB]">
            Enter 3D Engine
          </span>
          <span className="text-[10px] text-emerald-400 font-mono px-1.5 py-0.5 rounded bg-emerald-500/10">
            WebGL
          </span>
        </button>
      </div>

      {/* 2. Primary 2D Fast Recruiter Layout */}
      <div className={funSideActive ? "hidden" : "block"}>
        {children}
      </div>

      {/* 3. Opt-In Interactive 3D Playground Overlay */}
      {funSideActive && (
        <div className="fixed inset-0 z-50 bg-[#090B0F] flex flex-col">
          {/* Top Control Bar with 1-Click Exit */}
          <div className="p-4 flex items-center justify-between border-b border-[#1C2230] bg-[#0E121A]/80 backdrop-blur-md">
            <div className="flex items-center gap-2 text-xs font-mono text-[#949BAC]">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Interactive Spatial Mode Active</span>
            </div>
            <button
              onClick={() => setFunSideActive(false)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#141824] hover:bg-[#1A2030] text-xs text-[#EDEDEB] border border-[#1C2230] transition-colors"
            >
              <Layout className="w-3.5 h-3.5 text-[#949BAC]" />
              <span>Back to Clean 2D View</span>
              <X className="w-3.5 h-3.5 text-[#6B7280]" />
            </button>
          </div>

          {/* Canvas Container */}
          <div className="flex-1 relative">
            <Interactive3DPlayground />
          </div>
        </div>
      )}
    </>
  )
}
