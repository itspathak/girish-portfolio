import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Github, Linkedin, Mail, Menu, X } from 'lucide-react'
import { navLinks, profile } from '../../data/profile'
import { useScrolled } from '../../hooks/useScrolled'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useLockBody } from '../../hooks/useLockBody'

export default function Navbar() {
  const scrolled = useScrolled(30)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(navLinks.map((l) => l.href.slice(1)))
  useLockBody(open)

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          className={`container-x transition-all duration-300 ${
            scrolled ? 'pt-3' : 'pt-5'
          }`}
        >
          <div
            className={`flex items-center justify-between gap-2 rounded-2xl px-3 transition-all duration-300 sm:gap-4 sm:px-5 ${
              scrolled
                ? 'h-16 border border-edge bg-ink-900/85 shadow-[0_24px_60px_-32px_rgba(0,0,0,0.9)] backdrop-blur-xl'
                : 'h-[4.5rem] border border-transparent'
            }`}
          >
            <a href="#home" className="group flex min-w-0 items-center gap-2 sm:gap-3" aria-label={`${profile.name} — home`}>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-400/40 bg-brand-400/10 font-display text-sm font-bold text-brand-300 transition-colors group-hover:bg-brand-400/20">
                {profile.initials}
              </span>
              <span className="min-w-0 leading-tight">
                <span className="block truncate font-display text-[13px] font-bold tracking-wide text-white sm:text-[15px]">
                  {profile.name}
                </span>
                <span className="hidden text-[11px] text-mist-500 sm:block">{profile.tagline}</span>
              </span>
            </a>

            <nav aria-label="Primary" className="hidden items-center gap-1 xl:flex">
              {navLinks.map((link) => {
                const id = link.href.slice(1)
                const isActive = active === id
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? 'true' : undefined}
                    className={`rounded-full px-3.5 py-2 text-sm transition-colors ${
                      isActive ? 'bg-white/[.07] font-medium text-white' : 'text-mist-400 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </a>
                )
              })}
            </nav>

            <div className="flex shrink-0 items-center gap-2">
              <a href="#contact" className="inline-flex h-11 items-center justify-center rounded-full bg-brand-400 px-3 text-xs font-semibold text-ink-950 transition-colors hover:bg-brand-300 xl:hidden">
                Let&apos;s Talk
              </a>
              <div className="hidden xl:block">
                <a href="#contact" className="btn-primary btn-sm">
                  Let&apos;s Work Together
                  <ArrowUpRight size={15} strokeWidth={2.4} />
                </a>
              </div>
              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                aria-expanded={open}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-edge bg-white/[.03] text-mist-100 transition-colors hover:border-white/25 xl:hidden"
              >
                <Menu size={19} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-ink-950/95 backdrop-blur-2xl xl:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="container-x flex h-20 shrink-0 items-center justify-between">
              <span className="font-display text-lg font-bold text-white">{profile.name}</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-edge bg-white/[.03] text-mist-100 transition-colors hover:border-white/25"
              >
                <X size={19} />
              </button>
            </div>

            <motion.nav
              aria-label="Mobile"
              className="container-x flex flex-1 flex-col justify-center gap-1 pb-8"
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.055, delayChildren: 0.1 } } }}
            >
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-baseline gap-4 rounded-xl px-3 py-3.5 transition-colors hover:bg-white/[.04]"
                  variants={{
                    hidden: { opacity: 0, y: 18 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] } },
                  }}
                >
                  <span className="w-7 font-mono text-xs text-brand-400">0{i + 1}</span>
                  <span className="font-display text-[1.65rem] font-bold text-white">{link.label}</span>
                </motion.a>
              ))}
            </motion.nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.4 }}
              className="container-x space-y-5 pb-10"
            >
              <a href="#contact" onClick={() => setOpen(false)} className="btn-primary w-full">
                Let&apos;s Talk
                <ArrowUpRight size={16} strokeWidth={2.4} />
              </a>
              <div className="flex items-center justify-center gap-3">
                {[
                  { icon: Github, href: profile.github, label: 'GitHub' },
                  { icon: Linkedin, href: profile.linkedin, label: 'LinkedIn' },
                  { icon: Mail, href: `mailto:${profile.email}`, label: 'Email' },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-edge bg-white/[.03] text-mist-400 transition-colors hover:border-brand-400/40 hover:text-brand-300"
                  >
                    <Icon size={17} />
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
