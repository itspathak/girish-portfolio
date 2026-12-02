import { Bot, CodeXml, ShieldCheck } from 'lucide-react'

export default function WebsiteAssistantMockup() {
  return (
    <div aria-hidden="true" className="grid gap-3 bg-ink-950 p-3 sm:grid-cols-2 sm:p-5">
      <div className="min-w-0 rounded-xl border border-edge bg-ink-900 p-3">
        <p className="text-xs font-semibold text-white">Widget Installation</p>
        <div className="mt-3 rounded-lg border border-edge bg-white/[.03] p-2.5">
          <p className="font-mono text-xs text-mist-100">example.com</p>
          <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-brand-300">
            <ShieldCheck size={14} className="shrink-0" /> Domain verified
          </p>
        </div>
        <div className="mt-2 flex items-center gap-2 rounded-lg border border-edge p-2.5 text-[11px] text-mist-300">
          <CodeXml size={14} className="shrink-0 text-brand-300" /> Installation script ready
        </div>
      </div>

      <div className="min-w-0 overflow-hidden rounded-xl border border-brand-400/25 bg-ink-900">
        <p className="flex items-center gap-2 border-b border-edge bg-brand-400/10 px-3 py-2.5 text-xs font-semibold text-white">
          <Bot size={15} className="shrink-0 text-brand-300" /> Website Assistant
        </p>
        <div className="space-y-2 p-3 text-[11px] leading-relaxed">
          <p className="ml-auto w-fit rounded-lg bg-brand-400/15 px-3 py-2 text-mist-100">Where can I see your services?</p>
          <p className="w-fit rounded-lg bg-white/[.05] px-3 py-2 text-mist-300">You can browse our offerings on the Services page.</p>
        </div>
      </div>
    </div>
  )
}
