import { MessageCircle, Phone } from 'lucide-react'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import ClientWork from './sections/ClientWork'
import Principles from './sections/Principles'
import Services from './sections/Services'
import Process from './sections/Process'
import WhyMe from './sections/WhyMe'
import WorkHighlights from './sections/WorkHighlights'
import Contact from './sections/Contact'
import { profile } from './data/profile'

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand-400 focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-ink-950"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <ClientWork />
        <Principles />
        <Services />
        <Process />
        <WhyMe />
        <WorkHighlights />
        <Contact />
      </main>
      <Footer />
      <a
        href={profile.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 grid h-14 w-14 place-items-center rounded-full bg-[#087e4f] text-white shadow-lg transition-colors hover:bg-[#076941] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:right-6"
      >
        <MessageCircle size={32} strokeWidth={1.8} aria-hidden="true" />
        <Phone size={14} strokeWidth={2.3} aria-hidden="true" className="absolute" />
      </a>
    </>
  )
}
