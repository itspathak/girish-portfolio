export default function WindowFrame({ title, children, className = '' }) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-edge bg-ink-850/95 shadow-[0_36px_90px_-32px_rgba(0,0,0,0.85)] ${className}`}
    >
      <div className="flex items-center gap-2 border-b border-edge bg-white/[.025] px-3.5 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
        <div className="ml-2 flex-1 truncate rounded-md bg-white/[.04] px-2.5 py-1 font-mono text-[10px] text-mist-500">
          {title}
        </div>
      </div>
      {children}
    </div>
  )
}
