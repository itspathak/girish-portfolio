import { Folder, FileText, Search, Send, Sparkles, Pin } from 'lucide-react'

const suggestions = ['Summarize', 'Organize', 'Find duplicates']

const results = [
  { name: 'Contract_2026_Q1.pdf', meta: 'PDF · 1.2 MB' },
  { name: 'Contract_2026_Q2.pdf', meta: 'PDF · 1.1 MB' },
  { name: 'Contract_draft.docx', meta: 'DOCX · 480 KB' },
]

export default function AIExplorerMockup() {
  return (
    <div className="grid grid-cols-[1.25fr_1fr]">
      <div className="min-w-0 border-r border-edge p-2.5">
        <div className="flex items-center gap-2 pb-2">
          <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-md border border-edge bg-white/[.03] px-2 py-1 text-[9.5px] text-mist-500">
            <Search size={10} />
            Search files…
          </div>
        </div>
        <p className="pb-1 font-mono text-[8px] uppercase tracking-wider text-mist-500">Pinned</p>
        {['Documents', 'Contracts'].map((f) => (
          <div key={f} className="flex items-center gap-1.5 rounded-md px-1 py-1 text-[10px] text-mist-300">
            <Pin size={10} className="text-brand-400" />
            <Folder size={12} className="text-brand-300" strokeWidth={1.7} />
            {f}
          </div>
        ))}
        <p className="px-1 pt-2 pb-1 font-mono text-[8px] uppercase tracking-wider text-mist-500">Recent files</p>
        {results.map((r) => (
          <div
            key={r.name}
            className="flex items-center justify-between gap-2 rounded-md px-1 py-1.5 hover:bg-white/[.03]"
          >
            <span className="flex min-w-0 items-center gap-1.5">
              <FileText size={12} className="shrink-0 text-mist-400" />
              <span className="truncate text-[10px] text-mist-300">{r.name}</span>
            </span>
            <span className="shrink-0 text-[8.5px] text-mist-500">{r.meta}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-col bg-white/[.015] p-2.5">
        <div className="flex items-center justify-between pb-2">
          <span className="flex items-center gap-1.5 text-[10px] font-semibold text-white">
            <Sparkles size={11} className="text-brand-400" />
            Assistant
          </span>
          <span className="rounded-full border border-brand-400/30 bg-brand-400/10 px-1.5 py-0.5 font-mono text-[7.5px] uppercase tracking-wider text-brand-300">
            Beta
          </span>
        </div>

        <div className="ml-auto max-w-[85%] rounded-lg rounded-br-sm bg-white/[.06] px-2 py-1.5 text-[9.5px] leading-relaxed text-mist-200 text-right">
          Find every contract I signed this quarter
        </div>
        <div className="mt-1.5 max-w-[92%] rounded-lg rounded-bl-sm border border-edge bg-ink-900/80 px-2 py-1.5 text-[9.5px] leading-relaxed text-mist-300">
          Found <span className="font-semibold text-white">3 signed contracts</span> in Q1–Q2. They are grouped by
          date — preview any of them or organize into a folder.
        </div>
        <div className="mt-2 space-y-1">
          {results.map((r) => (
            <div
              key={r.name}
              className="flex items-center gap-1.5 rounded-md border border-edge bg-white/[.02] px-1.5 py-1"
            >
              <FileText size={10} className="text-brand-300" />
              <span className="truncate text-[9px] text-mist-300">{r.name}</span>
            </div>
          ))}
        </div>
        <div className="mt-2 flex gap-1">
          {suggestions.map((s) => (
            <span
              key={s}
              className="rounded-full border border-brand-400/30 bg-brand-400/[.07] px-1.5 py-0.5 text-[8.5px] font-medium text-brand-300"
            >
              {s}
            </span>
          ))}
        </div>
        <div className="mt-auto flex items-center gap-1.5 pt-2.5">
          <div className="flex-1 rounded-md border border-edge bg-ink-900 px-2 py-1.5 text-[9px] text-mist-500">
            Ask anything about your files…
          </div>
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-brand-400 text-ink-950">
            <Send size={11} />
          </span>
        </div>
      </div>
    </div>
  )
}
