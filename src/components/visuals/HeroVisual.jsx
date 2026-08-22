import { motion } from 'framer-motion'
import { Activity, Braces, FolderTree } from 'lucide-react'
import WindowFrame from './WindowFrame'
import TradingMockup from './TradingMockup'

function CodeCard() {
  return (
    <div className="overflow-hidden rounded-xl border border-edge bg-ink-900/95 shadow-[0_30px_70px_-28px_rgba(0,0,0,0.85)]">
      <div className="flex items-center gap-1.5 border-b border-edge px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="ml-1 font-mono text-[9px] text-mist-500">Portfolio.jsx</span>
      </div>
      <div className="space-y-0.5 p-3 font-mono text-[10px] leading-relaxed">
        <p>
          <span className="text-violet-400">const</span> <span className="text-sky-300">value</span>{' '}
          <span className="text-mist-500">=</span> <span className="text-emerald-300">useMarket</span>
          <span className="text-mist-400">(</span>
          <span className="text-amber-300">&apos;BTC&apos;</span>
          <span className="text-mist-400">)</span>
        </p>
        <p>
          <span className="text-violet-400">return</span> <span className="text-mist-400">(</span>
        </p>
        <p className="pl-3 text-mist-300">
          <span className="text-mist-500">&lt;</span>
          <span className="text-sky-300">Chart</span> <span className="text-brand-300">data</span>
          <span className="text-mist-500">=</span>
          <span className="text-mist-400">{'{'}</span>
          <span className="text-mist-200">value</span>
          <span className="text-mist-400">{'}'}</span>{' '}
          <span className="text-brand-300">live</span>{' '}
          <span className="text-mist-500">/&gt;</span>
        </p>
        <p className="pl-3 text-mist-300">
          <span className="text-mist-500">&lt;</span>
          <span className="text-sky-300">OrderPad</span> <span className="text-mist-500">/&gt;</span>
        </p>
        <p>
          <span className="text-mist-400">)</span>
        </p>
      </div>
    </div>
  )
}

function ExplorerMiniCard() {
  return (
    <div className="overflow-hidden rounded-xl border border-edge bg-ink-900/95 shadow-[0_30px_70px_-28px_rgba(0,0,0,0.85)]">
      <div className="flex items-center gap-2 border-b border-edge px-3 py-2">
        <FolderTree size={11} className="text-brand-400" />
        <span className="font-mono text-[9px] text-mist-500">File Explorer</span>
        <span className="ml-auto rounded-full bg-white/[.06] px-1.5 py-0.5 text-[8px] text-mist-400">Grid</span>
      </div>
      <div className="grid grid-cols-[64px_1fr]">
        <div className="space-y-1.5 border-r border-edge p-2">
          {['Home', 'Recent', 'Projects'].map((t) => (
            <div key={t} className="rounded-md bg-white/[.03] px-1.5 py-1 text-[8.5px] text-mist-400">
              {t}
            </div>
          ))}
        </div>
        <div className="space-y-1 p-2">
          {[
            ['components', 'folder'],
            ['dashboard.jsx', 'file'],
            ['market-api.js', 'file'],
          ].map(([name, type]) => (
            <div key={name} className="flex items-center gap-1.5 rounded-md bg-white/[.02] px-1.5 py-1">
              <span
                className={`h-1.5 w-1.5 rounded-sm ${type === 'folder' ? 'bg-brand-400' : 'bg-mist-500'}`}
              />
              <span className="font-mono text-[8.5px] text-mist-300">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function HeroVisual() {
  const chips = [
    { icon: Activity, label: 'Live Market Data', className: '-right-4 top-24 lg:-right-10', delay: '0s', anim: 'animate-float-slow' },
    { icon: Braces, label: 'Component Systems', className: '-left-4 bottom-40 lg:-left-12', delay: '1.2s', anim: 'animate-float' },
    { icon: FolderTree, label: 'Desktop-style UI', className: '-right-3 bottom-6 lg:-right-8', delay: '2s', anim: 'animate-float' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.25, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="relative mx-auto w-full max-w-[560px]"
      aria-hidden="true"
    >
      <div className="absolute -inset-10 -z-10 rounded-full bg-brand-500/[.09] blur-3xl" />
      <div className="absolute right-0 top-1/3 -z-10 h-56 w-56 rounded-full bg-indigo-500/[.07] blur-3xl" />

      <WindowFrame title="chainforge.app / portfolio">
        <TradingMockup />
      </WindowFrame>

      <div className="absolute -left-6 top-14 hidden w-52 animate-float-slow md:block lg:-left-14">
        <CodeCard />
      </div>

      <div className="absolute -bottom-12 -right-2 hidden w-60 animate-float md:block lg:-right-6" style={{ animationDelay: '1.6s' }}>
        <ExplorerMiniCard />
      </div>

      {chips.map((chip) => (
        <div
          key={chip.label}
          className={`absolute z-10 hidden items-center gap-2 rounded-full border border-edge bg-ink-900/90 px-3.5 py-2 shadow-lg backdrop-blur-md xl:flex ${chip.anim} ${chip.className}`}
          style={{ animationDelay: chip.delay }}
        >
          <chip.icon size={13} className="text-brand-400" />
          <span className="whitespace-nowrap text-xs font-medium text-mist-200">{chip.label}</span>
        </div>
      ))}
    </motion.div>
  )
}
