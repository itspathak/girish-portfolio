import { useState } from 'react'
import { ArrowUpRight, Check, Github } from 'lucide-react'
import SectionHeader from '../components/ui/SectionHeader'
import Reveal from '../components/ui/Reveal'
import { useLockBody } from '../hooks/useLockBody'
import { projects } from '../data/projects'
import Mockup from '../components/projects/Mockup'
import ProjectModal from '../components/projects/ProjectModal'

function PreviewButton({ project, onOpen }) {
  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`View ${project.title} details`}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onOpen()
        }
      }}
      className="group/preview cursor-pointer overflow-hidden rounded-2xl transition-transform duration-500 ease-out group-hover:scale-[1.02] focus-visible:outline-none"
    >
      <Mockup name={project.mockup} />
    </div>
  )
}

export default function Projects() {
  const [activeId, setActiveId] = useState(null)
  useLockBody(Boolean(activeId))
  const active = projects.find((p) => p.id === activeId) || null

  return (
    <section id="projects" className="section-pad">
      <div className="container-x">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Complex Applications, Designed & Built."
          description="A selection of interfaces I have designed and developed — each one solving a real product problem. Open a project to see the full case breakdown."
        />

        <div className="space-y-20 lg:space-y-28">
          {projects.map((project, i) => {
            const reversed = i % 2 === 1
            return (
              <Reveal key={project.id}>
                <article id={`project-${project.id}`} className="group grid scroll-mt-24 items-center gap-10 lg:grid-cols-[1.08fr_1fr] lg:gap-14">
                  <div className={reversed ? 'lg:order-2' : ''}>
                    <PreviewButton project={project} onOpen={() => setActiveId(project.id)} />
                  </div>

                  <div className={reversed ? 'lg:order-1' : ''}>
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-sm text-brand-400">{project.index}</span>
                      <span className="h-px flex-1 bg-white/[.07]" />
                      <span className="tag-accent !text-[9.5px]">{project.category}</span>
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-mist-400">
                      {project.description}
                    </p>

                    <ul className="mt-6 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                      {project.features.slice(0, 4).map((feature) => (
                        <li key={feature} className="flex items-start gap-2 text-[13px] text-mist-300">
                          <Check size={14} className="mt-0.5 shrink-0 text-brand-400" strokeWidth={2.6} />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-edge bg-white/[.03] px-2 py-1 font-mono text-[11px] text-mist-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="mt-8 flex flex-wrap gap-3">
                      <button type="button" onClick={() => setActiveId(project.id)} className="btn-primary btn-sm">
                        View Project
                        <ArrowUpRight size={15} strokeWidth={2.4} />
                      </button>
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noreferrer" className="btn-ghost btn-sm">
                          <Github size={15} />
                          GitHub
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>

      <ProjectModal project={active} onClose={() => setActiveId(null)} />
    </section>
  )
}
