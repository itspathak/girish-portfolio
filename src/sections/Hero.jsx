import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Atom, Download, LayoutPanelTop, MessagesSquare, Sparkles, WandSparkles } from 'lucide-react'
import { profile } from '../data/profile'
import HeroVisual from '../components/visuals/HeroVisual'

const badges = [
  { icon: Sparkles, label: '6 Years Experience' },
  { icon: Atom, label: 'React · Angular' },
  { icon: LayoutPanelTop, label: 'Web & Application Design' },
  { icon: WandSparkles, label: 'AI Prompt Engineer' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.08 * i, ease: [0.21, 0.47, 0.32, 0.98] },
  }),
}

export default function Hero() {
  const ref = useRef(null)

  const onMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    el.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <section
      id="home"
      ref={ref}
      onMouseMove={onMove}
      className="relative overflow-hidden pb-24 pt-36 lg:pb-32 lg:pt-48"
    >
      <div className="bg-grid mask-radial-top absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(560px circle at var(--mx, 70%) var(--my, 30%), rgba(52,223,195,0.06), transparent 65%)',
        }}
        aria-hidden="true"
      />

      <div className="container-x relative grid items-center gap-16 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
        <div>
          <motion.div
            className="flex flex-wrap gap-2"
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
          >
            {badges.map((badge) => (
              <span
                key={badge.label}
                className="inline-flex items-center gap-1.5 rounded-full border border-edge bg-white/[.03] px-3 py-1.5 text-xs text-mist-300 backdrop-blur-sm"
              >
                <badge.icon size={13} className="text-brand-400" />
                {badge.label}
              </span>
            ))}
          </motion.div>

          <motion.h1
            className="mt-7 font-display text-[2.55rem] font-extrabold leading-[1.06] tracking-tight text-white sm:text-6xl xl:text-[4.35rem]"
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
          >
            Designing Interfaces.
            <br />
            <span className="text-gradient">Building Experiences.</span>
          </motion.h1>

          <motion.p
            className="mt-6 text-base font-semibold text-mist-100 sm:text-lg"
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
          >
            {profile.role}
          </motion.p>

          <motion.p
            className="mt-3 max-w-xl text-base leading-relaxed text-mist-400"
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
          >
            I build full-stack web projects with React, Angular and API integrations, from business dashboards to
            enterprise applications.
          </motion.p>

          <motion.div
            className="mt-9 flex flex-wrap items-center gap-3.5"
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
          >
            <a href="#projects" className="btn-primary">
              View My Work
              <ArrowRight size={16} strokeWidth={2.4} />
            </a>
            <a href="#contact" className="btn-ghost">
              <MessagesSquare size={16} strokeWidth={2.2} />
              Let&apos;s Talk
            </a>
          </motion.div>

          <motion.a
            href={profile.resumeUrl}
            download
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-mist-400 underline decoration-white/20 underline-offset-8 transition-colors hover:text-brand-300 hover:decoration-brand-400/50"
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={5}
          >
            <Download size={15} />
            Download Resume
          </motion.a>
        </div>

        <HeroVisual />
      </div>
    </section>
  )
}
