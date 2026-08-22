import { TrendingUp, TrendingDown } from 'lucide-react'

const watchlist = [
  { sym: 'BTC / USD', price: '$67,240', change: '+2.41%', up: true },
  { sym: 'ETH / USD', price: '$3,481', change: '-1.18%', up: false },
  { sym: 'SOL / USD', price: '$172.90', change: '+4.06%', up: true },
]

const positions = [
  { sym: 'BTC', qty: '0.542', pl: '+$1,204', up: true },
  { sym: 'ETH', qty: '4.20', pl: '-$86.10', up: false },
  { sym: 'SOL', qty: '32.5', pl: '+$142.75', up: true },
]

function Chart() {
  return (
    <svg viewBox="0 0 320 110" preserveAspectRatio="none" className="h-28 w-full" aria-hidden="true">
      <defs>
        <linearGradient id="mock-chart-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fbbc05" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#fbbc05" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[24, 48, 72, 96].map((y) => (
        <line key={y} x1="0" y1={y} x2="320" y2={y} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
      ))}
      <path
        d="M0 86 C 22 80, 34 64, 54 68 S 90 46, 110 52 S 146 32, 166 38 S 202 20, 222 28 S 258 14, 282 20 L 306 16 L 320 13 L 320 110 L 0 110 Z"
        fill="url(#mock-chart-fill)"
      />
      <path
        d="M0 86 C 22 80, 34 64, 54 68 S 90 46, 110 52 S 146 32, 166 38 S 202 20, 222 28 S 258 14, 282 20 L 306 16 L 320 13"
        fill="none"
        stroke="#fbbc05"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="320" cy="13" r="3.2" fill="#fbbc05" />
      <circle cx="320" cy="13" r="7" fill="#fbbc05" opacity="0.25" className="animate-pulse-dot" style={{ transformOrigin: '320px 13px' }} />
    </svg>
  )
}

export default function TradingMockup() {
  return (
    <div className="space-y-3 p-3.5">
      <div className="grid grid-cols-3 gap-2">
        {watchlist.map((w) => (
          <div key={w.sym} className="rounded-lg border border-edge bg-white/[.02] px-2.5 py-2">
            <p className="truncate font-mono text-[9px] uppercase tracking-wider text-mist-500">{w.sym}</p>
            <p className="mt-1 truncate text-[12px] font-semibold text-white">{w.price}</p>
            <p
              className={`mt-0.5 flex items-center gap-1 text-[9.5px] font-medium ${
                w.up ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              {w.up ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
              {w.change}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-[1.55fr_1fr] gap-2.5">
        <div className="min-w-0 rounded-lg border border-edge bg-white/[.02] p-2.5">
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-mono text-[9px] uppercase tracking-wider text-mist-500">Portfolio Value</span>
            <span className="flex items-baseline gap-1.5">
              <span className="text-[13px] font-bold text-white">$124,530</span>
              <span className="text-[9.5px] font-medium text-emerald-400">+2.31%</span>
            </span>
          </div>
          <Chart />
        </div>

        <div className="flex min-w-0 flex-col rounded-lg border border-edge bg-white/[.02] p-2.5">
          <div className="grid grid-cols-2 gap-1 rounded-md bg-white/[.04] p-1">
            <span className="rounded-[5px] bg-emerald-500/15 py-1 text-center text-[10px] font-semibold text-emerald-400">
              Buy
            </span>
            <span className="py-1 text-center text-[10px] font-medium text-mist-500">Sell</span>
          </div>
          {['Price', 'Amount'].map((label) => (
            <div key={label} className="mt-1.5">
              <p className="mb-1 font-mono text-[8.5px] uppercase tracking-wider text-mist-500">{label}</p>
              <div className="rounded-md border border-edge bg-ink-900 px-2 py-1.5 text-[10px] text-mist-300">
                {label === 'Price' ? '67,240.00' : '0.250'}
              </div>
            </div>
          ))}
          <div className="mt-auto pt-2">
            <div className="rounded-md bg-brand-400 py-1.5 text-center text-[10px] font-semibold text-ink-950">
              Place Order
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-edge bg-white/[.02] px-2.5 py-2">
        <div className="grid grid-cols-[1fr_1fr_1fr_auto] gap-2 border-b border-edge pb-1.5 font-mono text-[8.5px] uppercase tracking-wider text-mist-500">
          <span>Asset</span>
          <span>Qty</span>
          <span>P / L</span>
          <span>Status</span>
        </div>
        {positions.map((p) => (
          <div key={p.sym} className="grid grid-cols-[1fr_1fr_1fr_auto] items-center gap-2 py-1.5 text-[10.5px]">
            <span className="font-semibold text-white">{p.sym}</span>
            <span className="text-mist-400">{p.qty}</span>
            <span className={`font-medium ${p.up ? 'text-emerald-400' : 'text-rose-400'}`}>{p.pl}</span>
            <span className="rounded-full bg-brand-400/10 px-1.5 py-0.5 text-[8.5px] font-semibold uppercase tracking-wide text-brand-300">
              Open
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
