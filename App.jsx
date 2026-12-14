import BackToTop from './src/components/BackToTop.jsx'
import Footer from './src/components/Footer.jsx'
import Navbar from './src/components/Navbar.jsx'
import ScrollProgress from './src/components/ScrollProgress.jsx'
import About from './src/sections/About.jsx'
import Contact from './src/sections/Contact.jsx'
import Education from './src/sections/Education.jsx'
import Hero from './src/sections/Hero.jsx'
import Projects from './src/sections/Projects.jsx'
import Skills from './src/sections/Skills.jsx'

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
