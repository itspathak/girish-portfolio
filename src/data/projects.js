export const projects = [
  {
    id: 'chainforge',
    index: '01',
    title: 'ChainForge — Paper Trading Platform',
    category: 'Trading Application',
    description:
      'A modern paper trading ecosystem spanning a trader-facing web portal and an admin control panel — designed around market monitoring, trading workflows and data visualization.',
    tech: ['React', 'JavaScript', 'REST APIs', 'UI Design'],
    features: [
      'Trader web portal',
      'Admin management panel',
      'Live market monitoring',
      'Interactive price chart',
      'Buy / Sell order pad',
      'Portfolio & positions',
    ],
    mockup: 'trading',
    github: null,
    details: {
      overview:
        'ChainForge is a paper trading ecosystem built around real trading workflows: watching markets, placing simulated orders and tracking performance — with a web portal for traders and a separate admin panel for managing the platform side.',
      problem:
        'Market interfaces are dense and fast-moving. Most tools bury the information that matters, making it hard to read price action and act quickly with confidence.',
      solution:
        'A focused dashboard hierarchy on the trader side: persistent watchlist, dominant price chart and a one-click order pad within a single viewport — plus a clean admin panel for overseeing accounts and platform activity.',
      contribution:
        'End-to-end frontend across both surfaces: layout systems, component architecture, chart integration, REST API data flow and the complete visual language. Backend endpoints were scaffolded with AI assistance under my direction.',
      ux: [
        'High-contrast market data with instant up / down recognition',
        'Order pad always reachable without losing chart context',
        'Tabular density balanced with deliberate breathing room',
        'Responsive collapse from multi-panel desktop to stacked mobile',
      ],
      challenges:
        'Rendering frequently updating data smoothly required careful state handling and memoized chart updates to keep the interface responsive under load.',
      outcome:
        'A fully functional simulation environment for practising trading strategies, delivered as a working application. Specific usage metrics are not published here.',
    },
  },
  {
    id: 'file-explorer',
    index: '02',
    title: 'Windows-Style File Explorer',
    category: 'Desktop UI Concept · File Management',
    description:
      'A Windows-inspired file explorer interface concept that explores familiar navigation patterns and modernized file-management workflows.',
    tech: ['UI Concept', 'Windows UI Patterns', 'Component Design', 'AI-Assisted Build'],
    features: [
      'Sidebar navigation tree',
      'Breadcrumb address bar',
      'Search & filtering',
      'Grid / List view toggle',
      'Context menus',
      'File details & properties panel',
    ],
    mockup: 'explorer',
    github: null,
    transparency:
      'Full transparency: this is a self-driven UI concept, not a shipped commercial product — and it was built with significant AI assistance. I designed and refined every screen; anything beyond the frontend had AI co-pilots.',
    details: {
      overview:
        'A Windows-inspired file explorer concept recreating familiar navigation patterns with a modern visual layer — an exploration of how classic desktop UX can feel contemporary.',
      problem:
        'Users rely on years of muscle memory from native file explorers. Any redesign must feel instantly familiar while staying efficient at deep folder levels.',
      solution:
        'Faithful information architecture — sidebar tree, breadcrumbs, dual view modes — refined with modern spacing, hover states and keyboard-friendly interactions.',
      contribution:
        'Interface architecture, navigation state model (history, breadcrumb sync), file listing views and the complete visual system.',
      ux: [
        'Navigation patterns matching platform conventions users already know',
        'Consistent selection states across grid and list modes',
        'Properties panel for at-a-glance metadata without dialogs',
        'Context menus placed exactly where muscle memory expects them',
      ],
      challenges:
        'Keeping selection, clipboard state and navigation history consistent across large folder trees demanded a predictable, centralized state model.',
      outcome:
        'A polished desktop-style exploration demonstrating complex state handling — presented honestly as a design concept, not a commercial release.',
    },
  },
  {
    id: 'ai-explorer',
    index: '03',
    title: 'AI-Assisted File Explorer',
    category: 'AI + Application UI',
    description:
      'An AI-assisted file exploration concept inspired by modern operating-system experiences, combining file navigation with intelligent assistance.',
    tech: ['React', 'UI Design', 'Concept Design', 'AI UX Patterns'],
    features: [
      'Split explorer + assistant layout',
      'Natural-language search',
      'Smart suggestions & AI actions',
      'Inline file preview',
      'Pinned & recent locations',
      'Modern desktop shell',
    ],
    mockup: 'aiExplorer',
    github: null,
    transparency:
      'Independent concept inspired by modern OS experiences — not affiliated with any operating system vendor, and not an official product.',
    details: {
      overview:
        'A concept project exploring how an AI assistant changes file workflows — from browsing folders to simply asking.',
      problem:
        'Finding files depends on remembering names and folder structures. Traditional search matches text; it does not understand intent.',
      solution:
        'A docked assistant panel that answers questions about files, suggests actions such as summarize, organize or find duplicates, and previews results inline without leaving context.',
      contribution:
        'Concept design, split-view interaction model, assistant conversation UI, suggestion and action affordances.',
      ux: [
        'Assistant is present but never steals space from the file canvas',
        'Every AI answer links back to real files and actions',
        'Suggestions phrased as one-tap actions, not open-ended prompts',
        'Preview keeps users in flow — no constant window switching',
      ],
      challenges:
        'Balancing AI visibility against screen space led to a collapsible, context-aware panel that appears when relevant and stays out of the way otherwise.',
      outcome:
        'A forward-looking concept exploring AI-native desktop productivity, presented as a design and engineering exploration.',
    },
  },
  {
    id: 'enterprise-dashboard',
    index: '04',
    title: 'Enterprise Dashboard',
    category: 'Business Application',
    description:
      'An operations-focused business dashboard consolidating analytics, records and administration into a single workspace.',
    tech: ['React', 'Data-driven UI', 'Charting', 'Component Systems'],
    features: [
      'KPI summary cards',
      'Analytics charts',
      'Filterable data tables',
      'User management',
      'Report views',
      'Collapsible sidebar navigation',
    ],
    mockup: 'dashboard',
    github: null,
    transparency:
      'Presented as a representative dashboard design and component system — not tied to any published client or business metrics.',
    details: {
      overview:
        'An enterprise dashboard designed as the daily workspace for business users: scannable KPIs up top, analytical depth underneath and administration within reach.',
      problem:
        'Business teams juggle multiple tools. Leadership needs answers at a glance while operators need drill-down detail — one interface must serve both.',
      solution:
        'A layered layout: a KPI band for instant status, a flexible analytics row and powerful filtered tables below — wrapped in a persistent, collapsible sidebar.',
      contribution:
        'Dashboard information architecture, chart and table component systems, filter logic UX and responsive behavior across breakpoints.',
      ux: [
        'Five-second orientation: status visible before any scrolling',
        'Progressive disclosure from summary KPIs to row-level detail',
        'Filters that combine without hidden dependencies',
        'Dense tables kept readable with sticky headers and clear zoning',
      ],
      challenges:
        'Wide, dense tables had to stay usable on smaller screens; constrained horizontal scroll regions and sticky columns preserved readability.',
      outcome:
        'A scalable template for internal tools and admin products, ready to grow feature by feature.',
    },
  },
  {
    id: 'modern-web-app',
    index: '05',
    title: 'Modern Web Application',
    category: 'Frontend Development',
    description:
      'A representative full-product frontend spanning public pages, authentication flows and an API-driven application area.',
    tech: ['React', 'Authentication UI', 'Complex Forms', 'Reusable Components'],
    features: [
      'Marketing pages + app shell',
      'Authentication flows',
      'Protected dashboard area',
      'Forms with validation',
      'API-driven data',
      'Reusable component library',
    ],
    mockup: 'webApp',
    github: null,
    details: {
      overview:
        'A full-product build pattern: public-facing surfaces, an authenticated application area and the shared design system that keeps both consistent.',
      problem:
        'Product teams need one coherent experience across marketing pages and logged-in tooling — without duplicated styles or inconsistent behavior.',
      solution:
        'A shared component library, token-based theming and route-level code organization covering public pages, auth guards and the app shell in a single system.',
      contribution:
        'Design system, routing and authentication guard patterns, form validation layer and API integration conventions.',
      ux: [
        'One visual language from landing page to dashboard',
        'Forms with inline validation and forgiving error recovery',
        'Loading and empty states treated as first-class designs',
        'Components built once, reused across every surface',
      ],
      challenges:
        'Forms with async validation and dependent fields required a robust, reusable validation strategy rather than per-screen logic.',
      outcome:
        'A maintainable foundation that teams can extend feature by feature without design drift.',
    },
  },
]
