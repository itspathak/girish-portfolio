import { useState } from 'react'
import { Github, Linkedin, Mail, Send } from 'lucide-react'
import Reveal from '../components/ui/Reveal'
import { profile } from '../data/profile'

const projectTypes = ['Website / Landing Page', 'Dashboard / Admin Panel', 'Trading UI', 'Application UI', 'UI / UX Design', 'Other']

const channels = [
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: Linkedin, label: 'LinkedIn', value: profile.linkedinLabel, href: profile.linkedin },
  { icon: Github, label: 'GitHub', value: profile.githubLabel, href: profile.github },
]

export default function Contact() {
  const [sent, setSent] = useState(false)

  const onSubmit = (e) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const subject = encodeURIComponent(`New project inquiry — ${data.get('type') || 'General'}`)
    const body = encodeURIComponent(
      `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nProject type: ${data.get('type')}\n\n${data.get('message')}`
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section id="contact" className="section-pad border-t border-edge bg-ink-900/40">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <Reveal>
            <span className="eyebrow">Contact</span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
              Have a Project in Mind?
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-mist-400">
              Whether you are building a modern website, dashboard, trading interface or complex application,
              let&apos;s discuss how I can help turn the idea into a polished digital experience.
            </p>

            <div className="mt-10 space-y-3">
              {channels.map((channel) => (
                <a
                  key={channel.label}
                  href={channel.href}
                  target={channel.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel="noreferrer"
                  className="card card-hover group flex items-center gap-4 px-5 py-4"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-brand-400/25 bg-brand-400/[.08] transition-colors group-hover:border-brand-400/50">
                    <channel.icon size={18} className="text-brand-300" strokeWidth={1.8} />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-mist-500">{channel.label}</span>
                    <span className="block text-sm font-medium text-mist-100">{channel.value}</span>
                  </span>
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} className="card p-7 sm:p-9" noValidate={false}>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-mist-300">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    className="field"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-mist-300">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@company.com"
                    className="field"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-type" className="mb-2 block text-sm font-medium text-mist-300">
                  Project Type
                </label>
                <select id="contact-type" name="type" className="field" defaultValue={projectTypes[0]}>
                  {projectTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-mist-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about your project — goals, timeline, and what success looks like."
                  className="field"
                />
              </div>

              <button type="submit" className="btn-primary mt-7 w-full sm:w-auto">
                Send Message
                <Send size={15} strokeWidth={2.2} />
              </button>

              {sent && (
                <p role="status" className="mt-4 rounded-xl border border-brand-400/30 bg-brand-400/[.08] px-4 py-3 text-sm text-brand-200">
                  Your email client should open with the message ready. If nothing happens, reach me directly at{' '}
                  <a href={`mailto:${profile.email}`} className="font-semibold underline underline-offset-2">
                    {profile.email}
                  </a>
                  .
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
