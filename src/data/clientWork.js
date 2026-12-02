export const clientProjects = [
  {
    id: 'metizsoft',
    index: '08',
    title: 'Metizsoft Inc — Corporate Website',
    category: 'Web Design · Frontend Development',
    description:
      'Corporate website designed and developed from scratch — every layout, animation and interaction hand-coded with HTML, CSS and vanilla JavaScript.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Web Animations'],
    features: [
      'Custom animated sections',
      'Responsive layouts',
      'Interactive UI elements',
      'Cross-browser support',
      'SEO-friendly markup',
      'Performance-conscious assets',
    ],
    mockup: 'website',
    github: null,
    liveUrl: 'https://metizsoftinc.com/',
    details: {
      overview:
        'The public website for Metizsoft Inc — a corporate presence built entirely by hand: no page builders, no UI kits, just clean semantic HTML, modern CSS and vanilla JavaScript driving every animation.',
      problem:
        'The site needed to feel polished and alive — scroll animations, hover states and transitions — while staying fast and maintainable without a heavy framework.',
      solution:
        'A lightweight custom build: structured semantic markup, CSS-driven layouts and Intersection Observer-based animations that keep the experience smooth on every device.',
      contribution:
        'Complete ownership of the frontend — design implementation, all animations and interactions, responsiveness and cross-browser behavior.',
      ux: [
        'Animations guide attention instead of decorating randomly',
        'Content-first responsive layout across breakpoints',
        'Consistent visual rhythm through spacing and typography',
        'Lightweight footprint for fast loading',
      ],
      challenges:
        'Recreating framework-grade motion and polish in vanilla JavaScript required disciplined structure so the code stayed readable and easy to extend.',
      outcome:
        'Shipped as the company’s live public website at metizsoftinc.com.',
    },
  },
  {
    id: 'disputifier',
    index: '09',
    title: 'Disputifier — Chargeback Admin UI',
    category: 'SaaS · Admin Dashboard',
    description:
      'Admin interface for a chargeback management application — case tracking, dispute workflows and status handling, built with HTML, CSS and JavaScript.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Admin UI'],
    features: [
      'Case management dashboard',
      'Dispute workflow tracking',
      'Status & deadline indicators',
      'Data tables with filters',
      'Role-based admin views',
      'Clean form interactions',
    ],
    mockup: 'chargeback',
    github: null,
    transparency:
      'This is a client product — admin screens are confidential, so only a representative UI mock is shown here. The interface itself was designed and built by me.',
    details: {
      overview:
        'An admin panel for Disputifier, a chargeback management platform: support teams track disputes, respond to deadlines and monitor outcomes from a single workspace.',
      problem:
        'Chargeback cases are deadline-driven and detail-heavy — agents need case state, evidence status and time sensitivity visible instantly, or money is lost.',
      solution:
        'A workflow-first dashboard: KPI band for immediate orientation, filterable case tables with unmistakable status colors, and clear indicators for approaching deadlines.',
      contribution:
        'Designed and developed the complete admin user interface — layout system, tables, forms, status language and interactive behaviors using HTML, CSS and JavaScript.',
      ux: [
        'Deadline pressure communicated through color and position',
        'Status vocabulary kept consistent across every screen',
        'Dense tables scannable at a glance',
        'Forms optimized for fast, repetitive data entry',
      ],
      challenges:
        'Balancing information density with clarity — agents live in these tables all day, so every pixel had to earn its place.',
      outcome:
        'Delivered as part of a working SaaS product; specific business figures remain confidential.',
    },
  },
  {
    id: 'roker',
    index: '10',
    title: 'Roker Inc — Smart Parking Admin Panel',
    category: 'Enterprise Admin · IoT Platform',
    description:
      'Admin panel work for an IoT-based smart parking platform — zone monitoring, occupancy states and operational management built with Angular and Angular Material.',
    tech: ['Angular', 'Angular Material', 'TypeScript', 'REST APIs'],
    features: [
      'Parking zone monitoring',
      'Live occupancy states',
      'Sensor / device status',
      'Session & booking tables',
      'Angular Material components',
      'Operational report views',
    ],
    mockup: 'parking',
    github: null,
    transparency:
      'Client project — internal admin screens are confidential, so a representative UI mock is shown. My contribution was real production work on the Angular admin panel.',
    details: {
      overview:
        'Admin panel development for Roker Inc’s IoT-based smart parking platform — giving operators live visibility into zones, occupancy, devices and active sessions.',
      problem:
        'Parking operators manage hundreds of sensors and spaces across locations; without a clear control panel, faults and capacity issues are discovered too late.',
      solution:
        'A Material-based Angular admin interface: zone-level monitoring with instant occupancy states, device health indicators and operational tables backed by REST APIs.',
      contribution:
        'Built and maintained admin panel interfaces using Angular and Angular Material — reusable components, API integration and consistent enterprise styling.',
      ux: [
        'Occupancy states readable from across the room',
        'Device faults surfaced before they become complaints',
        'Material components customized to a coherent brand look',
        'Tables and filters tuned for operator workflows',
      ],
      challenges:
        'Translating continuous IoT sensor data into a calm, legible interface required careful state design rather than raw data dumps.',
      outcome:
        'Contributed production Angular code to an enterprise IoT product; internal metrics are confidential.',
    },
  },
]
