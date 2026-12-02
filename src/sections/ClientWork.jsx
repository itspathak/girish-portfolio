import { useState } from 'react'
import { ArrowUpRight, Check, ExternalLink, Lock } from 'lucide-react'
import SectionHeader from '../components/ui/SectionHeader'
import Reveal from '../components/ui/Reveal'
import { useLockBody } from '../hooks/useLockBody'
import { clientProjects } from '../data/clientWork'
import Mockup from '../components/projects/Mockup'
import ProjectModal from '../components/projects/ProjectModal'

export default function ClientWork() {
  const [activeId, setActiveId] = useState(null)
  useLockBody(Boolean(activeId))
  const active = clientProjects.find((p) => p.id === activeId) || null

  return (
    <section id="client-work" className="section-pad border-t border-edge bg-ink-900/40">
      <div className="container-x">
        <SectionHeader
          eyebrow="Professional Client Work"
          title="Shipped for Real Companies."
          description="Production work delivered for clients and employers — alongside the featured builds above. Admin interfaces are confidential, so representative mocks stand in for real screens."
        />

        <div className="space-y-8">
          {clientProjects.map((project, i) => (
            <Reveal key={project.id}>
              <article id={`project-${project.id}`} className="card card-hover group grid scroll-mt-24 items-center gap-7 overflow-hidden p-6 sm:p-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
                <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                  <div
                    role="button"
                    tabIndex={0}
                    aria-label={`View ${project.title} details`}
                    onClick={() => setActiveId(project.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setActiveId(project.id)
                      }
                    }}
                    className="cursor-pointer transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  >
                    <Mockup name={project.mockup} />
                  </div>
                </div>

                <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-sm text-brand-400">{project.index}</span>
                    <span className="h-px flex-1 bg-white/[.07]" />
                    <span className="tag-accent !text-[9.5px]">{project.category}</span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-mist-400">{project.description}</p>

                  <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                    {project.features.slice(0, 3).map((feature) => (
                      <li key={feature} className="flex items-center gap-1.5 text-[13px] text-mist-300">
                        <Check size={13} className="shrink-0 text-brand-400" strokeWidth={2.6} />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-edge bg-white/[.03] px-2 py-1 font-mono text-[11px] text-mist-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button type="button" onClick={() => setActiveId(project.id)} className="btn-primary btn-sm">
                      View Details
                      <ArrowUpRight size={15} strokeWidth={2.4} />
                    </button>
                    {project.liveUrl ? (
                      <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-ghost btn-sm">
                        <ExternalLink size={14} />
                        Visit Live Site
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-white/15 px-3.5 py-2 text-xs text-mist-500">
                        <Lock size={12} />
                        Screens confidential
                      </span>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectModal project={active} onClose={() => setActiveId(null)} />
    </section>
  )
}
