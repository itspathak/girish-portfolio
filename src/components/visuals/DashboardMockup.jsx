import { MoreVertical, Filter, Users, FileText, Settings } from 'lucide-react'

const kpis = [
  { label: 'Revenue', value: '$84.2K', delta: '+12.4%', up: true },
  { label: 'Active Users', value: '3,214', delta: '+4.1%', up: true },
  { label: 'Orders', value: '892', delta: '-2.3%', up: false },
  { label: 'Uptime', value: '99.98%', delta: 'SLA met', up: true },
]

const bars = [42, 68, 50, 82, 58, 92, 74]
const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

const segments = [
  { label: 'Enterprise', pct: 46 },
  { label: 'Business', pct: 32 },
  { label: 'Starter', pct: 22 },
]

const rows = [
  { name: 'Acme Corp', plan: 'Enterprise', status: 'Active', tone: 'emerald' },
  { name: 'Northwind', plan: 'Business', status: 'Trial', tone: 'sky' },
  { name: 'Globex', plan: 'Starter', status: 'Active', tone: 'emerald' },
  { name: 'Initech', plan: 'Business', status: 'Churned', tone: 'rose' },
]

const tones = {
  emerald: 'bg-emerald-500/12 text-emerald-400',
  sky: 'bg-sky-500/12 text-sky-400',
  rose: 'bg-rose-500/12 text-rose-400',
}

export default function DashboardMockup() {
  return (
    <div className="grid grid-cols-[104px_1fr] text-left">
      <aside className="border-r border-edge bg-white/[.015] p-2">
        <div className="mb-2 flex items-center gap-1.5 px-1">
          <span className="h-4 w-4 rounded-md bg-brand-400/20" />
          <span className="text-[9px] font-semibold text-white">Admin</span>
        </div>
        {[Users, FileText, Settings].map((Icon, i) => (
          <div
            key={i}
            className={`mb-1 flex items-center gap-1.5 rounded-md px-1.5 py-1.5 text-[9.5px] ${
              i === 0 ? 'bg-brand-400/10 font-medium text-brand-300' : 'text-mist-400'
            }`}
          >
            <Icon size={11} />
            {['Users', 'Reports', 'Settings'][i]}
          </div>
        ))}
      </aside>

      <div className="min-w-0 space-y-2 p-2.5">
        <div className="grid grid-cols-4 gap-1.5">
          {kpis.map((k) => (
            <div key={k.label} className="rounded-lg border border-edge bg-white/[.02] px-2 py-1.5">
              <p className="truncate font-mono text-[7.5px] uppercase tracking-wider text-mist-500">{k.label}</p>
              <p className="mt-0.5 truncate text-[12px] font-bold text-white">{k.value}</p>
              <p className={`text-[8px] font-medium ${k.up ? 'text-emerald-400' : 'text-rose-400'}`}>{k.delta}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-[1.35fr_1fr] gap-1.5">
          <div className="rounded-lg border border-edge bg-white/[.02] p-2">
            <p className="font-mono text-[7.5px] uppercase tracking-wider text-mist-500">Weekly revenue</p>
            <div className="mt-1.5 flex h-[72px] items-end gap-1.5">
              {bars.map((h, i) => (
                <div key={i} className="flex flex-1 flex-col items-center gap-1">
                  <div
                    className={`w-full rounded-t-[3px] ${i === 5 ? 'bg-brand-400' : 'bg-brand-400/35'}`}
                    style={{ height: `${h}%` }}
                  />
                  <span className="text-[6.5px] text-mist-500">{days[i]}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-lg border border-edge bg-white/[.02] p-2">
            <p className="font-mono text-[7.5px] uppercase tracking-wider text-mist-500">Plans</p>
            <div className="mt-2 space-y-1.5">
              {segments.map((s) => (
                <div key={s.label}>
                  <div className="flex justify-between text-[8.5px] text-mist-300">
                    <span>{s.label}</span>
                    <span className="text-mist-500">{s.pct}%</span>
                  </div>
                  <div className="mt-0.5 h-1 rounded-full bg-white/[.06]">
                    <div className="h-full rounded-full bg-brand-400/70" style={{ width: `${s.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-edge bg-white/[.02] px-2 py-1.5">
          <div className="flex items-center justify-between pb-1">
            <p className="font-mono text-[7.5px] uppercase tracking-wider text-mist-500">Customers</p>
            <span className="flex items-center gap-1 rounded-md border border-edge px-1.5 py-0.5 text-[8px] text-mist-400">
              <Filter size={8} />
              Filters
            </span>
          </div>
          <div className="grid grid-cols-[1.4fr_1fr_.9fr_auto] gap-2 border-b border-edge pb-1 font-mono text-[7px] uppercase tracking-wider text-mist-500">
            <span>Customer</span>
            <span>Plan</span>
            <span>Status</span>
            <span />
          </div>
          {rows.map((r) => (
            <div
              key={r.name}
              className="grid grid-cols-[1.4fr_1fr_.9fr_auto] items-center gap-2 py-1 text-[9px]"
            >
              <span className="truncate font-medium text-mist-100">{r.name}</span>
              <span className="text-mist-400">{r.plan}</span>
              <span>
                <span className={`rounded-full px-1.5 py-0.5 text-[7.5px] font-semibold ${tones[r.tone]}`}>
                  {r.status}
                </span>
              </span>
              <MoreVertical size={9} className="text-mist-500" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
