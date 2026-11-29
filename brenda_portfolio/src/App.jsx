import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import Models from './components/sections/Models'
import Rigs from './components/sections/Rigs'
import Animations from './components/sections/Animations'
import Storyboards from './components/sections/Storyboards'
import Skills from './components/sections/Skills'

export default function App() {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary">
      <Navbar />

      <main>
        <Hero />
        <Models />
        <Rigs />
        <Animations />
        <Storyboards />
        <Skills />
      </main>

      <Footer />
    </div>
  )
}
