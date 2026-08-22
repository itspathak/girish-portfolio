import { Lock, ToggleLeft, Check } from 'lucide-react'

function StatCard({ label, value, delta }) {
  return (
    <div className="rounded-lg border border-edge bg-white/[.02] px-2.5 py-2">
      <p className="font-mono text-[7.5px] uppercase tracking-wider text-mist-500">{label}</p>
      <div className="mt-0.5 flex items-baseline gap-1.5">
        <span className="text-[13px] font-bold text-white">{value}</span>
        <span className="flex items-center gap-0.5 text-[8px] font-medium text-emerald-400">
          {delta}
          <TrendMark />
        </span>
      </div>
    </div>
  )
}

function TrendMark() {
  return (
    <svg width="8" height="8" viewBox="0 0 10 10" fill="none" aria-hidden="true">
      <path d="M1 8 L5 3 L9 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function WebAppMockup() {
  return (
    <div className="space-y-2 p-3 text-left">
      <div className="grid grid-cols-2 gap-1.5">
        <StatCard label="Monthly visits" value="48,203" delta="+8.2%" />
        <StatCard label="Sign-ups" value="1,284" delta="+3.5%" />
      </div>

      <div className="grid grid-cols-[1fr_1.15fr] gap-2">
        <div className="rounded-lg border border-edge bg-white/[.02] p-2.5">
          <p className="text-[11px] font-semibold text-white">Welcome back</p>
          <p className="pb-2 pt-0.5 text-[8.5px] text-mist-500">Sign in to your account</p>
          {['Email address', 'Password'].map((label) => (
            <div key={label} className="mb-1.5">
              <p className="mb-0.5 font-mono text-[7px] uppercase tracking-wider text-mist-500">{label}</p>
              <div className="rounded-md border border-edge bg-ink-900 px-2 py-1.5 text-[9px] text-mist-500">
                {label === 'Email address' ? 'you@company.com' : '••••••••'}
              </div>
            </div>
          ))}
          <div className="mt-2 rounded-md bg-brand-400 py-1.5 text-center text-[9.5px] font-semibold text-ink-950">
            Sign In
          </div>
          <p className="pt-1.5 text-center font-mono text-[7px] uppercase tracking-wider text-mist-500">
            <Lock size={7} className="mr-0.5 inline" /> Secured session
          </p>
        </div>

        <div className="rounded-lg border border-edge bg-white/[.02] p-2.5">
          <p className="text-[11px] font-semibold text-white">Complete profile</p>
          <p className="pb-2 pt-0.5 text-[8.5px] text-mist-500">Validated form with dependent fields</p>
          {['Full name', 'Company role'].map((label) => (
            <div key={label} className="mb-1.5">
              <p className="mb-0.5 flex items-center justify-between font-mono text-[7px] uppercase tracking-wider text-mist-500">
                {label}
                <span className="flex items-center gap-0.5 normal-case tracking-normal text-emerald-400">
                  <Check size={7} /> valid
                </span>
              </p>
              <div className="rounded-md border border-emerald-500/30 bg-ink-900 px-2 py-1.5 text-[9px] text-mist-300">
                {label === 'Full name' ? 'Alex Morgan' : 'Product Designer'}
              </div>
            </div>
          ))}
          <div className="flex items-center justify-between rounded-md border border-edge bg-ink-900 px-2 py-1.5">
            <span className="text-[8.5px] text-mist-300">Email notifications</span>
            <ToggleLeft size={16} className="text-brand-400" />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1 rounded-lg border border-edge bg-white/[.02] px-2.5 py-2">
        <span className="font-mono text-[7px] uppercase tracking-wider text-mist-500">Shared components:</span>
        {['Button', 'Input', 'Select', 'Toggle', 'Card', 'Modal'].map((c) => (
          <span
            key={c}
            className="rounded-full border border-edge bg-white/[.04] px-1.5 py-0.5 text-[8px] text-mist-300"
          >
            {c}
          </span>
        ))}
      </div>
    </div>
  )
}
