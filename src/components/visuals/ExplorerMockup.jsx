import {
  ChevronLeft,
  ChevronRight,
  Search,
  LayoutGrid,
  List,
  Folder,
  FileText,
  Home,
  Clock,
  Star,
  HardDrive,
} from 'lucide-react'

const tree = [
  { icon: Home, label: 'Home', active: false },
  { icon: Clock, label: 'Recent', active: false },
  { icon: Star, label: 'Favorites', active: false },
  { icon: HardDrive, label: 'This PC', active: false },
]

const files = [
  { name: 'components', type: 'folder' },
  { name: 'hooks', type: 'folder' },
  { name: 'styles', type: 'folder' },
  { name: 'App.jsx', type: 'file', meta: '4 KB' },
  { name: 'index.css', type: 'file', meta: '11 KB' },
  { name: 'api.js', type: 'file', meta: '2 KB' },
  { name: 'README.md', type: 'file', meta: '1 KB' },
  { name: 'package.json', type: 'file', meta: '1 KB' },
]

export default function ExplorerMockup() {
  return (
    <div className="grid grid-cols-[118px_1fr] text-left">
      <aside className="border-r border-edge bg-white/[.015] p-2">
        <p className="px-1.5 pb-1 font-mono text-[8px] uppercase tracking-wider text-mist-500">Quick access</p>
        {tree.map((t) => (
          <div key={t.label} className="flex items-center gap-1.5 rounded-md px-1.5 py-1 text-[10px] text-mist-400">
            <t.icon size={11} />
            {t.label}
          </div>
        ))}
        <p className="px-1.5 pt-2 pb-1 font-mono text-[8px] uppercase tracking-wider text-mist-500">Projects</p>
        <div className="flex items-center gap-1.5 rounded-md bg-brand-400/10 px-1.5 py-1 text-[10px] font-medium text-brand-300">
          <Folder size={11} />
          portfolio
        </div>
        <div className="ml-3 flex items-center gap-1.5 rounded-md px-1.5 py-1 text-[10px] text-mist-400">
          <Folder size={11} />
          src
        </div>
      </aside>

      <div className="min-w-0 p-2.5">
        <div className="flex items-center gap-1.5 pb-2">
          <button
            type="button"
            aria-label="Back"
            className="flex h-6 w-6 items-center justify-center rounded-md border border-edge text-mist-500"
          >
            <ChevronLeft size={12} />
          </button>
          <button
            type="button"
            aria-label="Forward"
            className="flex h-6 w-6 items-center justify-center rounded-md border border-edge text-mist-500"
          >
            <ChevronRight size={12} />
          </button>
          <div className="min-w-0 flex-1 truncate rounded-md border border-edge bg-white/[.03] px-2 py-1 text-[9.5px] text-mist-400">
            This PC <span className="text-mist-500">›</span> Projects <span className="text-mist-500">›</span>{' '}
            <span className="text-white">portfolio</span>
          </div>
          <div className="hidden items-center gap-1.5 rounded-md border border-edge bg-white/[.03] px-2 py-1 text-[9.5px] text-mist-500 sm:flex">
            <Search size={10} />
            Search
          </div>
          <div className="flex overflow-hidden rounded-md border border-edge">
            <span className="flex h-6 w-6 items-center justify-center bg-white/[.07] text-white" title="List view">
              <List size={11} />
            </span>
            <span className="flex h-6 w-6 items-center justify-center text-mist-500" title="Grid view">
              <LayoutGrid size={11} />
            </span>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-1.5">
          {files.map((f) => (
            <div
              key={f.name}
              className={`flex flex-col items-center gap-1 rounded-lg border px-1 py-2.5 ${
                f.name === 'App.jsx'
                  ? 'border-brand-400/40 bg-brand-400/[.07]'
                  : 'border-transparent bg-white/[.02]'
              }`}
            >
              {f.type === 'folder' ? (
                <Folder size={20} className="text-brand-300" strokeWidth={1.6} />
              ) : (
                <FileText size={20} className="text-mist-400" strokeWidth={1.5} />
              )}
              <span className="w-full truncate text-center text-[9px] text-mist-300">{f.name}</span>
              {f.meta && <span className="text-[8px] text-mist-500">{f.meta}</span>}
            </div>
          ))}
        </div>

        <div className="mt-2 flex items-center justify-between border-t border-edge pt-1.5 text-[8.5px] text-mist-500">
          <span>12 items · 1 item selected</span>
          <span className="font-mono">Details ▸</span>
        </div>
      </div>
    </div>
  )
}
