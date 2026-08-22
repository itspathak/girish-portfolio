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
import Testimonials from './sections/Testimonials'
import Contact from './sections/Contact'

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
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
