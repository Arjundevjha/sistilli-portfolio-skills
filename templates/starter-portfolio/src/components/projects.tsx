"use client"

import React from "react"
import { ArrowUpRight, GitBranch } from "lucide-react"

const projects = [
  {
    title: "Distributed Key-Value Cache & Consensus Engine",
    badge: "Distributed Systems & Go",
    description: "High-throughput Raft consensus cluster with sub-millisecond replication latency and persistent write-ahead logging.",
    architecture: "Go · Raft Protocol · gRPC · Zero-Allocation Memory Pools · Docker",
    metrics: "Handles 45,000 req/sec with < 2ms P99 latency. 100% test coverage.",
    tags: ["Go", "Distributed Systems", "gRPC", "Docker", "Raft"],
    liveUrl: "https://demo.example.com",
    githubUrl: "https://github.com/example/consensus-engine"
  },
  {
    title: "Event-Driven Conversational Agent Pipeline",
    badge: "Agentic AI & Next.js",
    description: "Multi-tenant autonomous reasoning pipeline with streaming tool execution, vector embeddings, and real-time schema validation.",
    architecture: "Next.js 15 · TypeScript · OpenAI / Claude APIs · PostgreSQL · pgvector",
    metrics: "Deployed for 12,000 monthly active users across 3 organizations.",
    tags: ["Next.js", "TypeScript", "AI Agents", "PostgreSQL", "Tailwind CSS"],
    liveUrl: "https://agent.example.com",
    githubUrl: "https://github.com/example/agent-pipeline"
  },
  {
    title: "Real-Time Collaborative Spatial Whiteboard",
    badge: "WebSockets & Canvas",
    description: "Multiplayer infinite canvas engine with Conflict-Free Replicated Data Types (CRDTs) and 60 FPS hardware-accelerated rendering.",
    architecture: "React · WebSockets · Yjs · Canvas API · Redis Pub/Sub",
    metrics: "Supports 150 concurrent active cursors per room without jitter.",
    tags: ["TypeScript", "Canvas", "WebSockets", "CRDTs", "Redis"],
    liveUrl: "https://whiteboard.example.com",
    githubUrl: "https://github.com/example/spatial-whiteboard"
  }
]

export function Projects() {
  return (
    <section id="projects" className="py-20 px-4 border-t border-[#1C2230]">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider mb-2 block">
            Proof of Work
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-[#EDEDEB]">
            Flagship Engineering Systems
          </h2>
          <p className="text-sm text-[#949BAC] mt-2">
            Curated selection of production systems featuring live working deployments, technical benchmarks, and public source code.
          </p>
        </div>

        <div className="flex flex-col gap-8">
          {projects.map((p, idx) => (
            <article
              key={idx}
              className="p-6 sm:p-8 rounded-2xl bg-[#0E121A] border border-[#1C2230] hover:border-white/20 transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-medium">
                  {p.badge}
                </span>
                <span className="text-xs font-mono text-[#6B7280]">
                  Project 0{idx + 1}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-[#EDEDEB] tracking-tight mb-3">
                {p.title}
              </h3>

              <p className="text-sm text-[#949BAC] leading-relaxed mb-4">
                {p.description}
              </p>

              <div className="p-3.5 rounded-xl bg-[#141824] border border-[#1C2230] mb-6">
                <div className="text-xs font-mono text-[#EDEDEB]/90 mb-1">
                  {p.architecture}
                </div>
                <div className="text-xs text-emerald-400/90 font-mono">
                  {p.metrics}
                </div>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-[#1C2230]">
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#EDEDEB] text-[#090B0F] font-semibold text-xs hover:bg-white transition-colors"
                >
                  <span>Launch Live Demo</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#090B0F]" />
                </a>

                <a
                  href={p.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#141824] hover:bg-[#1A2030] border border-[#1C2230] text-[#EDEDEB] text-xs font-medium transition-colors"
                >
                  <GitBranch className="w-3.5 h-3.5 text-[#949BAC]" />
                  <span>Source Code</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
