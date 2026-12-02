import TradingMockup from '../visuals/TradingMockup'
import ExplorerMockup from '../visuals/ExplorerMockup'
import AIExplorerMockup from '../visuals/AIExplorerMockup'
import DashboardMockup from '../visuals/DashboardMockup'
import WebAppMockup from '../visuals/WebAppMockup'
import WebsiteMockup from '../visuals/WebsiteMockup'
import ChargebackMockup from '../visuals/ChargebackMockup'
import ParkingMockup from '../visuals/ParkingMockup'
import ShopifyMobileMockup from '../visuals/ShopifyMobileMockup'
import WebsiteAssistantMockup from '../visuals/WebsiteAssistantMockup'

const registry = {
  shopifyMobile: { component: ShopifyMobileMockup, title: 'Mobile storefront / Shopify integration' },
  websiteAssistant: { component: WebsiteAssistantMockup, title: 'Website assistant / widget installation' },
  trading: { component: TradingMockup, title: 'chainforge.app / trader portal' },
  explorer: { component: ExplorerMockup, title: 'File Explorer — This PC › Projects' },
  aiExplorer: { component: AIExplorerMockup, title: 'Files — AI Workspace' },
  dashboard: { component: DashboardMockup, title: 'admin.enterprise / overview' },
  webApp: { component: WebAppMockup, title: 'app.modernweb / overview' },
  website: { component: WebsiteMockup, title: 'metizsoftinc.com' },
  chargeback: { component: ChargebackMockup, title: 'disputifier.admin / disputes' },
  parking: { component: ParkingMockup, title: 'roker.admin / zones · live' },
}

export default function Mockup({ name }) {
  const entry = registry[name]
  if (!entry) return null
  const Mock = entry.component
  return (
    <div className="bg-grid rounded-xl border border-edge bg-ink-900/70 p-3 sm:p-5">
      <div className="rounded-lg bg-ink-850/60 p-1">
        <div className="overflow-hidden rounded-md border border-edge bg-ink-900/90 shadow-[0_24px_70px_-30px_rgba(0,0,0,0.9)]">
          <div className="flex items-center gap-2 border-b border-edge bg-white/[.025] px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-[#ff5f57]/80" />
            <span className="h-2 w-2 rounded-full bg-[#febc2e]/80" />
            <span className="h-2 w-2 rounded-full bg-[#28c840]/80" />
            <span className="ml-1 truncate font-mono text-[9.5px] text-mist-500">{entry.title}</span>
          </div>
          <Mock />
        </div>
      </div>
    </div>
  )
}
