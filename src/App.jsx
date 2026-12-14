import BackToTop from './components/BackToTop.jsx'
import Footer from './components/Footer.jsx'
import Navbar from './components/Navbar.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'
import About from './sections/About.jsx'
import Contact from './sections/Contact.jsx'
import Education from './sections/Education.jsx'
import Hero from './sections/Hero.jsx'
import Projects from './sections/Projects.jsx'
import Skills from './sections/Skills.jsx'

function App() {
  return (
    <div className="relative isolate min-h-screen overflow-x-clip bg-background">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <ScrollProgress />
      <div className="ambient-glow ambient-glow-purple" aria-hidden="true" />
      <div className="ambient-glow ambient-glow-blue" aria-hidden="true" />
      <Navbar />
      <main id="main-content" tabIndex="-1">
        <Hero />
        <About />
        <Skills />
        <Education />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}

export default App
