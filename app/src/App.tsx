import About from './components/About'
import Contact from './components/Contact'
import CursorGlow from './components/CursorGlow'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Nav from './components/Nav'
import Projects from './components/Projects'
import Services from './components/Services'
import Skills from './components/Skills'
import Testimonial from './components/Testimonial'
import { useTheme } from './hooks/useTheme'

export default function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <>
      <div className="backdrop-glow" aria-hidden="true" />
      <div className="noise" aria-hidden="true" />
      <CursorGlow />

      <Nav theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <Hero />
        <About />
        <Skills />
        <Services />
        <Experience />
        <Projects />
        <Testimonial />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
