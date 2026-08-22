import { ArrowUpRight } from 'lucide-react'
import SectionHeader from '../components/ui/SectionHeader'
import Reveal from '../components/ui/Reveal'
import { services } from '../data/services'

export default function Services() {
  return (
    <section id="services" className="section-pad">
      <div className="container-x">
        <SectionHeader
          eyebrow="Services"
          title="What I Can Build."
          description="From a single landing page to a complete application interface — the same standard of design and engineering applies."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={(i % 3) * 0.07} className={i === services.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''}>
              <a
                href="#contact"
                className="card card-hover group flex h-full flex-col p-7"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-brand-400/25 bg-brand-400/[.08] transition-colors group-hover:border-brand-400/50">
                    <service.icon size={20} className="text-brand-300" strokeWidth={1.8} />
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="text-mist-500 opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-300 group-hover:opacity-100"
                  />
                </div>
                <h3 className="mt-6 font-display text-lg font-bold text-white">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist-400">{service.description}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
