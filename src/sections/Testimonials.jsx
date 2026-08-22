import { Quote } from 'lucide-react'
import SectionHeader from '../components/ui/SectionHeader'
import Reveal from '../components/ui/Reveal'

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-pad">
      <div className="container-x">
        <SectionHeader eyebrow="Testimonials" title="What Clients Say." />

        <Reveal>
          <div className="mx-auto flex max-w-2xl flex-col items-center rounded-3xl border border-dashed border-white/[.14] bg-white/[.015] px-8 py-14 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-edge bg-white/[.04]">
              <Quote size={22} className="text-brand-400" strokeWidth={1.6} />
            </span>
            <p className="mt-7 font-display text-xl font-semibold text-mist-100">
              Client testimonials will be added here.
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-mist-500">
              This space is intentionally reserved for real feedback from real collaborations — no invented quotes,
              ever.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
