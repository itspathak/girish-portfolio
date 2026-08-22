import { ArrowUpRight, Menu } from 'lucide-react'

const services = [
  { title: 'Web Development', bars: ['w-4/5', 'w-3/5'] },
  { title: 'UI / UX Design', bars: ['w-4/5', 'w-2/3'] },
  { title: 'Digital Marketing', bars: ['w-3/4', 'w-1/2'] },
]

export default function WebsiteMockup() {
  return (
    <div className="p-3 text-left">
      <div className="flex items-center gap-2 border-b border-edge pb-2">
        <span className="flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-brand-400" />
          <span className="text-[9px] font-bold text-white">Metizsoft</span>
        </span>
        <span className="ml-auto flex items-center gap-2">
          {['Services', 'Work', 'About'].map((t) => (
            <span key={t} className="hidden text-[8px] text-mist-500 sm:inline">{t}</span>
          ))}
          <Menu size={11} className="text-mist-400 sm:hidden" />
          <span className="rounded-full bg-brand-400 px-2 py-0.5 text-[7.5px] font-semibold text-ink-950">Contact</span>
        </span>
      </div>

      <div className="grid grid-cols-[1.25fr_1fr] items-center gap-3 py-3">
        <div>
          <span className="inline-block rounded-full border border-brand-400/30 bg-brand-400/[.08] px-1.5 py-0.5 text-[6.5px] font-semibold uppercase tracking-wider text-brand-300">
            IT Solutions
          </span>
          <div className="mt-1.5 space-y-1">
            <div className="h-2.5 w-11/12 rounded-sm bg-white/80" />
            <div className="h-2.5 w-8/12 rounded-sm bg-white/80" />
            <div className="h-2.5 w-9/12 rounded-sm bg-brand-400" />
          </div>
          <div className="mt-2 space-y-1">
            <div className="h-1 w-full rounded-full bg-white/10" />
            <div className="h-1 w-10/12 rounded-full bg-white/10" />
          </div>
          <div className="mt-2.5 flex gap-1.5">
            <span className="flex items-center gap-0.5 rounded-full bg-brand-400 px-2 py-1 text-[7px] font-semibold text-ink-950">
              Get Started <ArrowUpRight size={6} />
            </span>
            <span className="rounded-full border border-edge px-2 py-1 text-[7px] text-mist-300">Our Work</span>
          </div>
        </div>
        <div className="relative h-[74px] overflow-hidden rounded-lg border border-edge bg-gradient-to-br from-brand-500/15 via-transparent to-indigo-500/10">
          <div className="absolute -right-3 -top-3 h-14 w-14 rounded-full bg-brand-400/20 blur-lg" />
          <div className="absolute bottom-2 left-2 space-y-1 rounded-md border border-edge bg-ink-900/90 p-1.5">
            <div className="h-1 w-12 rounded-full bg-white/20" />
            <div className="h-1 w-8 rounded-full bg-brand-400/60" />
          </div>
          <div className="absolute right-2 top-2 flex items-center gap-1 rounded-md border border-edge bg-ink-900/90 px-1.5 py-1">
            <span className="h-1 w-1 animate-pulse-dot rounded-full bg-emerald-400" />
            <span className="text-[6px] text-mist-400">99.9% uptime</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1.5 border-t border-edge pt-2.5">
        {services.map((s) => (
          <div key={s.title} className="rounded-lg border border-edge bg-white/[.02] p-1.5">
            <div className="mb-1 h-3 w-3 rounded-md bg-brand-400/20" />
            <p className="truncate text-[7px] font-semibold text-mist-100">{s.title}</p>
            <div className="mt-1 space-y-0.5">
              {s.bars.map((w, i) => (
                <div key={i} className={`h-0.5 ${w} rounded-full bg-white/10`} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
