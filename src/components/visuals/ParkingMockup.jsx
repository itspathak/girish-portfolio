import { Car, Activity, MapPin } from 'lucide-react'

const slots = [
  { id: 'A-01', state: 'occupied' },
  { id: 'A-02', state: 'free' },
  { id: 'A-03', state: 'free' },
  { id: 'A-04', state: 'reserved' },
  { id: 'B-01', state: 'occupied' },
  { id: 'B-02', state: 'occupied' },
  { id: 'B-03', state: 'free' },
  { id: 'B-04', state: 'offline' },
  { id: 'C-01', state: 'free' },
  { id: 'C-02', state: 'reserved' },
  { id: 'C-03', state: 'occupied' },
  { id: 'C-04', state: 'free' },
]

const styles = {
  free: 'border-emerald-500/40 bg-emerald-500/[.08]',
  occupied: 'border-white/15 bg-white/[.05]',
  reserved: 'border-brand-400/50 bg-brand-400/[.09]',
  offline: 'border-white/[.07] bg-transparent opacity-50',
}

export default function ParkingMockup() {
  const free = slots.filter((s) => s.state === 'free').length

  return (
    <div className="grid grid-cols-[1.3fr_1fr] gap-2.5 p-3 text-left">
      <div>
        <div className="flex items-center gap-1.5 pb-2">
          <MapPin size={11} className="text-brand-400" />
          <span className="text-[9.5px] font-semibold text-white">Zone Overview</span>
          <span className="ml-auto rounded-md border border-edge px-1.5 py-0.5 text-[7.5px] text-mist-400">
            Downtown · L2
          </span>
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          {slots.map((s) => (
            <div key={s.id} className={`flex h-9 flex-col items-center justify-center gap-0.5 rounded-md border ${styles[s.state]}`}>
              {s.state === 'occupied' && <Car size={9} className="text-mist-400" />}
              <span className="font-mono text-[7px] text-mist-300">{s.id}</span>
              <span className={`text-[5.5px] uppercase tracking-wide ${
                s.state === 'free' ? 'text-emerald-400' : s.state === 'reserved' ? 'text-brand-300' : 'text-mist-500'
              }`}>
                {s.state}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-2 flex gap-2 text-[7px] text-mist-500">
          <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-sm border border-emerald-500/50 bg-emerald-500/20" /> Free</span>
          <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-sm border border-white/20 bg-white/10" /> Occupied</span>
          <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-sm border border-brand-400/60 bg-brand-400/20" /> Reserved</span>
        </div>
      </div>

      <div className="space-y-1.5 border-l border-edge pl-2.5">
        <p className="flex items-center gap-1 text-[9.5px] font-semibold text-white">
          <Activity size={11} className="text-brand-400" />
          Live Stats
        </p>
        {[
          { label: 'Occupancy', pct: '68%', width: '68%' },
          { label: 'Free now', pct: `${free * 8}%`, width: `${free * 8}%` },
          { label: 'Sensors online', pct: '96%', width: '96%' },
        ].map((r) => (
          <div key={r.label}>
            <div className="flex justify-between text-[8px] text-mist-300">
              <span>{r.label}</span>
              <span className="text-mist-500">{r.pct}</span>
            </div>
            <div className="mt-0.5 h-1 rounded-full bg-white/[.06]">
              <div className="h-full rounded-full bg-brand-400/70" style={{ width: r.width }} />
            </div>
          </div>
        ))}
        <div className="rounded-lg border border-edge bg-white/[.02] p-1.5">
          <p className="font-mono text-[6.5px] uppercase tracking-wider text-mist-500">Active sessions</p>
          <div className="mt-1 space-y-1">
            {['TKT-8841 · 02:14:36', 'TKT-8839 · 01:02:11'].map((t) => (
              <div key={t} className="flex items-center justify-between rounded bg-white/[.03] px-1.5 py-1">
                <span className="font-mono text-[7.5px] text-mist-200">{t.split(' · ')[0]}</span>
                <span className="font-mono text-[7.5px] text-brand-300">{t.split(' · ')[1]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
