import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
import Research from './Components/Research'
import Projects from './Components/Projects'
import Education from './Components/Education'
import Skills from './Components/Skills'
import Contact from './Components/Contact'
import Footer from './Components/Footer'

function App() {
  return (
    <>
      <Navbar />
      <main className="page">
        <Hero />
        <Research />
        <Projects />
        <Education />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
