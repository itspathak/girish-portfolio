import { Check } from 'lucide-react'
import SectionHeader from '../components/ui/SectionHeader'
import Reveal from '../components/ui/Reveal'

const strengths = [
  '5+ years of frontend experience',
  'Strong UI / UX understanding',
  'React and Angular experience',
  'Complex application experience',
  'Enterprise application experience',
  'Trading application experience',
  'Desktop-style application experience',
  'Responsive design expertise',
  'Clean, reusable components',
  'Focus on usability',
]

export default function WhyMe() {
  return (
    <section id="why-me" className="section-pad border-y border-edge bg-ink-900/40">
      <div className="container-x">
        <SectionHeader eyebrow="Why Work With Me" title="Experience You Can Build On." align="left" />

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <p className="text-base leading-relaxed text-mist-400">
              I am not the cheapest option — I am the one who asks the right questions before writing code. With
              five-plus years across websites, dashboards, trading platforms and desktop-style applications, I bring
              pattern recognition that only comes from shipping complex software.
            </p>
            <p className="mt-4 text-base leading-relaxed text-mist-400">
              You get one person who can design the interface and build it properly: no handoff gaps, no translation
              loss between design and engineering.
            </p>
            <a href="#contact" className="btn-primary mt-8">
              Start a Conversation
            </a>
          </Reveal>

          <ul className="grid content-start gap-3 sm:grid-cols-2">
            {strengths.map((item, i) => (
              <Reveal key={item} delay={i * 0.04}>
                <li className="card flex h-full items-center gap-3 px-4 py-3.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-400/[.12]">
                    <Check size={13} className="text-brand-300" strokeWidth={3} />
                  </span>
                  <span className="text-sm text-mist-300">{item}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
