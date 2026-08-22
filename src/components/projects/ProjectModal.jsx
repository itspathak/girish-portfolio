import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, ExternalLink, Github, Info, X } from 'lucide-react'
import { profile } from '../../data/profile'
import Mockup from './Mockup'

function Block({ title, children }) {
  return (
    <div>
      <h4 className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-mist-500">{title}</h4>
      <div className="text-sm leading-relaxed text-mist-300">{children}</div>
    </div>
  )
}

export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    if (!project) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [project, onClose])

  useEffect(() => {
    if (project) closeRef.current?.focus()
  }, [project])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[80] overflow-y-auto bg-ink-950/85 backdrop-blur-md"
          onClick={onClose}
        >
          <div className="container-x flex min-h-full items-start justify-center py-8 sm:py-14">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${project.title} — project details`}
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="relative w-full max-w-4xl rounded-3xl border border-edge bg-ink-900 shadow-[0_60px_140px_-40px_rgba(0,0,0,1)]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-xl border border-edge bg-ink-850/90 text-mist-300 transition-colors hover:border-white/30 hover:text-white"
              >
                <X size={17} />
              </button>

              <div className="border-b border-edge p-7 pr-16 sm:p-10">
                <span className="tag-accent">{project.category}</span>
                <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
                  {project.title}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-mist-400 sm:text-base">
                  {project.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="chip !cursor-default">
                      {t}
                    </span>
                  ))}
                </div>

                {project.transparency && (
                  <div className="mt-6 flex gap-3 rounded-xl border border-amber-400/25 bg-amber-400/[.06] px-4 py-3.5">
                    <Info size={16} className="mt-0.5 shrink-0 text-amber-300" />
                    <p className="text-[13px] leading-relaxed text-amber-200/90">{project.transparency}</p>
                  </div>
                )}
              </div>

              <div className="space-y-9 p-7 sm:p-10">
                <Mockup name={project.mockup} />
                <p className="-mt-4 text-center text-xs text-mist-500">
                  Interface preview — representative product mockup.
                </p>

                <div className="grid gap-9 sm:grid-cols-2">
                  <Block title="The Problem">{project.details.problem}</Block>
                  <Block title="The Solution">{project.details.solution}</Block>
                </div>

                <Block title="My Contribution">{project.details.contribution}</Block>

                <div>
                  <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-mist-500">
                    UI / UX Decisions
                  </h4>
                  <ul className="grid gap-2.5 sm:grid-cols-2">
                    {project.details.ux.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-mist-300">
                        <Check size={15} className="mt-0.5 shrink-0 text-brand-400" strokeWidth={2.4} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid gap-9 sm:grid-cols-2">
                  <Block title="Challenges">{project.details.challenges}</Block>
                  <Block title="Outcome">{project.details.outcome}</Block>
                </div>

                <div className="flex flex-wrap items-center gap-3 border-t border-edge pt-7">
                  <a href="#contact" onClick={onClose} className="btn-primary btn-sm">
                    Discuss a Similar Project
                    <ArrowUpRight size={15} strokeWidth={2.4} />
                  </a>
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-ghost btn-sm">
                      <ExternalLink size={14} />
                      Visit Live Site
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer" className="btn-ghost btn-sm">
                      <Github size={15} />
                      GitHub
                    </a>
                  )}
                  <a
                    href={`mailto:${profile.email}?subject=${encodeURIComponent(`Question about: ${project.title}`)}`}
                    className="ml-auto text-xs text-mist-500 underline decoration-white/20 underline-offset-4 transition-colors hover:text-brand-300"
                  >
                    Ask about the details of this build
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
