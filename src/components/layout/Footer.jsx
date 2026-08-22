import { Github, Linkedin, Mail } from 'lucide-react'
import { navLinks, profile } from '../../data/profile'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-edge">
      <div className="container-x flex flex-col items-center justify-between gap-8 py-12 md:flex-row md:items-start">
        <div className="flex flex-col items-center gap-3 md:items-start">
          <a href="#home" className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-brand-400/40 bg-brand-400/10 font-display text-xs font-bold text-brand-300">
              {profile.initials}
            </span>
            <span className="leading-tight">
              <span className="block font-display text-sm font-bold text-white">{profile.name}</span>
              <span className="block text-[11px] text-mist-500">{profile.tagline}</span>
            </span>
          </a>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-mist-400 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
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
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-edge bg-white/[.03] text-mist-400 transition-colors hover:border-brand-400/40 hover:text-brand-300"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>
      <div className="border-t border-edge py-5">
        <p className="container-x text-center text-xs text-mist-500">
          © {year} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
