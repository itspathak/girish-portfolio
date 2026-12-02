import { ArrowLeftRight, Headphones, Package, ShoppingBag, UserRound } from 'lucide-react'

export default function ShopifyMobileMockup() {
  return (
    <div aria-hidden="true" className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 bg-ink-950 px-3 py-6 sm:gap-4 sm:px-6">
      <div className="w-full max-w-48 justify-self-end rounded-2xl border border-brand-400/25 bg-ink-900 p-2 sm:p-3">
        <div className="mx-auto mb-3 h-1 w-8 rounded-full bg-white/20" />
        <div className="flex items-center justify-between gap-1 text-[10px] font-semibold text-white sm:text-xs">
          <span>Storefront</span>
          <UserRound size={12} className="shrink-0 text-brand-300" />
        </div>
        <div className="mt-3 grid grid-cols-2 gap-1.5 sm:gap-2">
          {['Product A', 'Product B'].map((product) => (
            <div key={product} className="min-w-0 rounded-md border border-edge bg-white/[.04] p-1.5">
              <div className="grid aspect-square place-items-center rounded bg-brand-400/10">
                <Package size={16} className="text-brand-300" />
              </div>
              <p className="mt-1 truncate text-[9px] text-mist-300">{product}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-1 rounded-md bg-brand-400 px-1.5 py-2 text-[9px] font-semibold text-ink-950 sm:text-[11px]">
          <ShoppingBag size={12} className="shrink-0" /> Checkout
        </div>
        <div className="mt-2 flex items-center gap-1 text-[9px] text-mist-300 sm:text-[11px]">
          <Headphones size={12} className="shrink-0 text-brand-300" /> Chat assistant
        </div>
      </div>

      <ArrowLeftRight size={16} className="text-brand-300" />

      <div className="max-w-48 rounded-xl border border-edge bg-ink-900 p-2 sm:p-3">
        <p className="text-[10px] font-semibold text-white sm:text-xs">Shopify Admin</p>
        <div className="mt-3 space-y-2 text-[9px] text-mist-300 sm:text-[11px]">
          <p className="rounded-md bg-white/[.04] p-2">Catalog updates</p>
          <p className="rounded-md bg-brand-400/10 p-2 text-brand-300">New order received</p>
        </div>
      </div>
    </div>
  )
}
