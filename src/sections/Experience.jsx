import { Clock } from 'lucide-react'
import SectionHeader from '../components/ui/SectionHeader'
import Reveal from '../components/ui/Reveal'
import { experience } from '../data/experience'

export default function Experience() {
  return (
    <section id="experience" className="section-pad">
      <div className="container-x">
        <SectionHeader eyebrow="Professional Experience" title="Experience & Expertise" />

        <Reveal className="mx-auto max-w-3xl">
          <div className="card flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:gap-5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-brand-400/30 bg-brand-400/10">
              <Clock size={20} className="text-brand-300" strokeWidth={1.8} />
            </span>
            <div>
              <p className="font-display text-lg font-bold text-white">
                5+ Years in Web Design &amp; Frontend Development
              </p>
              <p className="mt-1 text-sm text-mist-500">
                Presented as a progression of expertise — detailed employment history is available on request.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="relative mx-auto mt-12 max-w-3xl">
          <span
            className="absolute bottom-4 left-[7px] top-4 w-px bg-gradient-to-b from-brand-400/50 via-white/10 to-transparent"
            aria-hidden="true"
          />
          <ol className="space-y-8">
            {experience.map((item, i) => (
              <li key={item.step} className="relative pl-10">
                <span
                  className="absolute left-0 top-7 h-[15px] w-[15px] rounded-full border-2 border-brand-400 bg-ink-950 shadow-[0_0_14px_rgba(52,223,195,0.45)]"
                  aria-hidden="true"
                />
                <Reveal delay={i * 0.06}>
                  <article className="card card-hover p-6">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
                      <span className="font-mono text-xs text-brand-400/80">{item.step}</span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-mist-400">{item.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-edge bg-white/[.03] px-2 py-1 font-mono text-[11px] text-mist-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
