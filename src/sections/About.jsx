import { Clock, Atom, Layers, Database, PenTool, AppWindow } from 'lucide-react'
import SectionHeader from '../components/ui/SectionHeader'
import Reveal from '../components/ui/Reveal'

const domains = [
  'Web Applications',
  'Enterprise Applications',
  'Trading Interfaces',
  'Dashboards',
  'Windows-Style Applications',
  'File Management Systems',
  'AI-Assisted Applications',
]

const capabilities = [
  { icon: Clock, value: '5+ Years', label: 'Hands-on experience' },
  { icon: Atom, value: 'React', label: 'Component-driven frontends' },
  { icon: Layers, value: 'Angular', label: 'Enterprise-grade SPAs' },
  { icon: Database, value: '.NET', label: 'Project exposure (AI-assisted builds)' },
  { icon: PenTool, value: 'UI / UX', label: 'Design-led development' },
  { icon: AppWindow, value: 'Complex Apps', label: 'Dashboards & desktop-style UI' },
]

export default function About() {
  return (
    <section id="about" className="section-pad">
      <div className="container-x">
        <SectionHeader
          eyebrow="About Me"
          title="More Than Just a Frontend Developer."
        />

        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <Reveal>
            <div className="space-y-5 text-base leading-relaxed text-mist-400">
              <p>
                I specialize in designing and developing modern interfaces for complex applications — the kind of
                software where information density, workflow clarity and visual polish all have to coexist. Over the
                past five-plus years I have moved from building responsive websites to shaping entire application
                experiences.
              </p>
              <p>
                My work spans web applications, enterprise software, trading interfaces, dashboards, Windows-style
                applications, file management systems and AI-assisted tools. Each of these taught me something
                different about how people actually use software under real conditions.
              </p>
              <p>
                What sets my work apart is not only writing clean frontend code — it is understanding the product
                behind it: the user flow, the usability constraints and the visual experience that makes complex
                systems feel effortless. I design with intent, then build with precision.
              </p>
            </div>

            <div className="mt-8 rounded-2xl border border-brand-400/25 bg-brand-400/[.05] p-6">
              <p className="eyebrow">Full Transparency</p>
              <p className="mt-3 text-sm leading-relaxed text-mist-300">
                Honest disclosure, served with a smile: the <span className="font-semibold text-white">.NET backends
                on my projects were largely built with AI assistance</span> — I designed every screen and then
                directed AI tooling for the backend plumbing. I don&apos;t sell myself as a .NET engineer; I&apos;m
                the designer-developer who knows how to get the whole product across the finish line.
              </p>
            </div>

            <div className="mt-8">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-mist-500">
                Domains I have worked across
              </p>
              <div className="flex flex-wrap gap-2">
                {domains.map((d) => (
                  <span key={d} className="chip">
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="grid content-start gap-4 sm:grid-cols-2 lg:mt-2">
            {capabilities.map((cap, i) => (
              <Reveal key={cap.value} delay={i * 0.07}>
                <div className="card card-hover h-full p-5">
                  <div className="flex items-center justify-between">
                    <cap.icon size={18} className="text-brand-400" strokeWidth={1.8} />
                    <span className="h-px w-8 bg-white/10" />
                  </div>
                  <p className="mt-4 font-display text-xl font-bold text-white">{cap.value}</p>
                  <p className="mt-1 text-sm text-mist-500">{cap.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
