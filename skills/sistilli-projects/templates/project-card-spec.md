# Project Card Specification Template

Use this React / Tailwind component structure for every flagship project card:

```tsx
interface ProjectCardProps {
  title: string
  badge: string
  problemStatement: string
  architectureDetails: string
  tags: string[]
  liveUrl?: string
  githubUrl: string
  diagramUrl?: string
  previewImage: string
}

export function SistilliProjectCard({
  title,
  badge,
  problemStatement,
  architectureDetails,
  tags,
  liveUrl,
  githubUrl,
  diagramUrl,
  previewImage,
}: ProjectCardProps) {
  return (
    <article className="rounded-2xl border border-[#1C2230] bg-[#0E121A] p-6 sm:p-8 flex flex-col justify-between transition-all hover:border-white/20">
      <div>
        {/* Status / Category Badge */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            {badge}
          </span>
          {diagramUrl && (
            <a
              href={diagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[#949BAC] hover:text-[#EDEDEB] flex items-center gap-1 transition-colors"
            >
              <span>Architecture Map</span>
              <span className="text-xs">↗</span>
            </a>
          )}
        </div>

        {/* Project Title */}
        <h3 className="text-xl sm:text-2xl font-bold text-[#EDEDEB] tracking-tight mb-3">
          {title}
        </h3>

        {/* 4-Part Description */}
        <p className="text-sm text-[#949BAC] leading-relaxed mb-4">
          {problemStatement}
        </p>
        <p className="text-xs text-[#EDEDEB]/70 leading-relaxed font-mono bg-[#141824] p-3 rounded-xl border border-[#1C2230] mb-6">
          {architectureDetails}
        </p>

        {/* Technology Tag Chips */}
        <div className="flex flex-wrap gap-1.5 mb-8">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-lg bg-[#141824] border border-[#1C2230] text-xs text-[#949BAC]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Dual Outbound Triggers (Live Demo + Source Repo) */}
      <div className="flex items-center gap-3 pt-4 border-t border-[#1C2230]">
        {liveUrl && (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#EDEDEB] text-[#090B0F] font-semibold text-xs hover:bg-white transition-colors"
          >
            <span>Launch Live Demo</span>
            <span>↗</span>
          </a>
        )}
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#141824] hover:bg-[#1A2030] border border-[#1C2230] text-[#EDEDEB] text-xs font-medium transition-colors"
        >
          <span>View Source Code</span>
          <span>↗</span>
        </a>
      </div>
    </article>
  )
}
```
