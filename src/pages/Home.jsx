import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Skills from '../components/Skills'
import Experience from '../components/Experience'
import Projects from '../components/Projects'
import Services from '../components/Services'
import WhyWork from '../components/WhyWork'
import Process from '../components/Process'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import { useSectionReveal } from '../hooks/useSectionReveal'

export default function Home() {
  useSectionReveal()

  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Services />
        <WhyWork />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
