import SectionHeader from '../components/ui/SectionHeader'
import Reveal from '../components/ui/Reveal'

const steps = [
  { n: '01', title: 'Discover', description: 'Understand requirements, users and constraints.' },
  { n: '02', title: 'Plan', description: 'Define structure, user flow and architecture.' },
  { n: '03', title: 'Design', description: 'Create the visual system and the interface.' },
  { n: '04', title: 'Develop', description: 'Build responsive and reusable components.' },
  { n: '05', title: 'Refine', description: 'Test, polish and optimize every detail.' },
]

export default function Process() {
  return (
    <section id="process" className="section-pad">
      <div className="container-x">
        <SectionHeader
          eyebrow="Process"
          title="From Idea to Interface."
          description="A repeatable process that keeps projects predictable and quality consistent — whether it is a five-page website or a full application UI."
        />

        <div className="relative">
          <span
            className="absolute left-0 right-0 top-[26px] hidden h-px bg-white/[.08] lg:block"
            aria-hidden="true"
          />
          <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {steps.map((step, i) => (
              <li key={step.n} className="relative">
                <Reveal delay={i * 0.08}>
                  <span className="relative z-10 flex h-[52px] w-[52px] items-center justify-center rounded-full border border-brand-400/40 bg-ink-950 font-mono text-sm font-semibold text-brand-300 shadow-[0_0_24px_rgba(52,223,195,0.15)]">
                    {step.n}
                  </span>
                  <h3 className="mt-5 font-display text-base font-bold text-white">{step.title}</h3>
                  <p className="mt-1.5 max-w-[240px] text-sm leading-relaxed text-mist-400">{step.description}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
