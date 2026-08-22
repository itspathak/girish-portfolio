import { Scale, Clock, TrendingUp } from 'lucide-react'

const kpis = [
  { icon: Scale, label: 'Open cases', value: '128' },
  { icon: TrendingUp, label: 'Win rate', value: '76%' },
  { icon: Clock, label: 'Due in 48h', value: '9' },
]

const cases = [
  { id: '#CB-2041', amount: '$412.00', reason: 'Fraud', status: 'In review', tone: 'amber' },
  { id: '#CB-2040', amount: '$89.99', reason: 'Not received', status: 'Won', tone: 'emerald' },
  { id: '#CB-2038', amount: '$1,240.00', reason: 'Duplicate', status: 'Won', tone: 'emerald' },
  { id: '#CB-2036', amount: '$56.20', reason: 'Subscription', status: 'Lost', tone: 'rose' },
]

const tones = {
  amber: 'bg-amber-400/10 text-amber-300',
  emerald: 'bg-emerald-500/10 text-emerald-400',
  rose: 'bg-rose-500/10 text-rose-400',
}

export default function ChargebackMockup() {
  return (
    <div className="space-y-2 p-3 text-left">
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-semibold text-white">Disputes Overview</p>
        <span className="rounded-md border border-edge px-1.5 py-0.5 text-[7.5px] text-mist-400">
          Last 30 days ▾
        </span>
      </div>

      <div className="grid grid-cols-3 gap-1.5">
        {kpis.map((k) => (
          <div key={k.label} className="flex items-center gap-1.5 rounded-lg border border-edge bg-white/[.02] px-2 py-1.5">
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-brand-400/[.12]">
              <k.icon size={10} className="text-brand-300" />
            </span>
            <span>
              <span className="block font-mono text-[6.5px] uppercase tracking-wider text-mist-500">{k.label}</span>
              <span className="block text-[11px] font-bold text-white">{k.value}</span>
            </span>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-edge bg-white/[.02] px-2 py-1.5">
        <div className="grid grid-cols-[1fr_.9fr_1fr_auto] gap-2 border-b border-edge pb-1 font-mono text-[7px] uppercase tracking-wider text-mist-500">
          <span>Case</span>
          <span>Amount</span>
          <span>Reason</span>
          <span>Status</span>
        </div>
        {cases.map((c) => (
          <div key={c.id} className="grid grid-cols-[1fr_.9fr_1fr_auto] items-center gap-2 py-1.5 text-[9px]">
            <span className="font-mono text-mist-100">{c.id}</span>
            <span className="text-mist-300">{c.amount}</span>
            <span className="truncate text-mist-400">{c.reason}</span>
            <span className={`rounded-full px-1.5 py-0.5 text-[7px] font-semibold ${tones[c.tone]}`}>
              {c.status}
            </span>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-1">
        {['All', 'Evidence due', 'Under review', 'Resolved'].map((f, i) => (
          <span
            key={f}
            className={`rounded-full px-2 py-0.5 text-[7.5px] font-medium ${
              i === 0 ? 'bg-brand-400 text-ink-950' : 'border border-edge text-mist-400'
            }`}
          >
            {f}
          </span>
        ))}
      </div>
    </div>
  )
}
