import { useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import SectionHeader from '../components/ui/SectionHeader'
import Reveal from '../components/ui/Reveal'
import { projects } from '../data/projects'
import { clientProjects } from '../data/clientWork'

const highlights = [
  ...projects.filter(({ id }) => id === 'shopify-mobile-storefront'),
  ...clientProjects,
]

export default function WorkHighlights() {
  const [activeIndex, setActiveIndex] = useState(0)
  const project = highlights[activeIndex]

  const move = (direction) => {
    setActiveIndex((index) => (index + direction + highlights.length) % highlights.length)
  }

  return (
    <section id="work-highlights" aria-label="Project highlights" className="section-pad">
      <div className="container-x">
        <SectionHeader title="Project Highlights" />

        <Reveal className="mx-auto max-w-3xl">
          <div className="card px-5 py-8 text-center sm:px-12 sm:py-10">
            <div aria-live="polite" aria-atomic="true" className="flex min-h-64 flex-col items-center justify-center sm:min-h-48">
              <p className="text-xs font-medium text-brand-300">{project.category}</p>
              <h3 className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">{project.title}</h3>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-mist-300 sm:text-base">{project.details.contribution}</p>
              <a href={`#project-${project.id}`} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-300 hover:underline">
                Explore project <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>

            <div className="mt-6 flex items-center justify-center gap-3">
              <button type="button" onClick={() => move(-1)} aria-label="Previous project" className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-edge text-mist-100 hover:border-brand-400 hover:text-brand-300">
                <ArrowLeft size={18} aria-hidden="true" />
              </button>
              <div className="flex items-center">
                {highlights.map((highlight, index) => (
                  <button key={highlight.id} type="button" onClick={() => setActiveIndex(index)} aria-label={`Show ${highlight.title}`} aria-current={index === activeIndex ? 'true' : undefined} className="grid h-10 w-8 place-items-center rounded-full">
                    <span className={`h-2.5 rounded-full ${index === activeIndex ? 'w-5 bg-brand-400' : 'w-2.5 bg-white/25'}`} />
                  </button>
                ))}
              </div>
              <button type="button" onClick={() => move(1)} aria-label="Next project" className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-edge text-mist-100 hover:border-brand-400 hover:text-brand-300">
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
