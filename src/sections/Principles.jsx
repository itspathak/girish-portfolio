import { Compass, Layers, PenTool, Sparkles } from 'lucide-react'
import SectionHeader from '../components/ui/SectionHeader'
import Reveal from '../components/ui/Reveal'

const principles = [
  {
    n: '01',
    icon: Compass,
    title: 'Understand',
    description: 'Understand the product, the users and the requirements before touching a single pixel.',
  },
  {
    n: '02',
    icon: Layers,
    title: 'Structure',
    description: 'Build scalable layouts and reusable component systems that can grow with the product.',
  },
  {
    n: '03',
    icon: PenTool,
    title: 'Design',
    description: 'Create clean, intuitive and consistent interfaces that make complex things feel simple.',
  },
  {
    n: '04',
    icon: Sparkles,
    title: 'Refine',
    description: 'Polish interactions, responsiveness and usability until everything feels intentional.',
  },
]

export default function Principles() {
  return (
    <section id="approach" className="section-pad border-y border-edge bg-ink-900/40">
      <div className="container-x">
        <SectionHeader
          eyebrow="Design System"
          title="How I Build Interfaces."
          description="Writing code is the last step. This is the process that makes the difference between a page that works and a product people enjoy using."
        />

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {principles.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.08} className="h-full">
              <div className="card card-hover relative h-full overflow-hidden p-7">
                <span
                  className="pointer-events-none absolute -right-1 -top-3 select-none font-display text-[5.2rem] font-extrabold leading-none text-white/[.045]"
                  aria-hidden="true"
                >
                  {p.n}
                </span>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-400/25 bg-brand-400/[.08]">
                  <p.icon size={19} className="text-brand-300" strokeWidth={1.8} />
                </span>
                <h3 className="mt-6 font-display text-lg font-bold text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist-400">{p.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
