import { motion, MotionConfig, useScroll, useSpring } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import CareerObjective from './components/CareerObjective'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CursorGlow from './components/ui/CursorGlow'

export default function App() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })

  return (
    <MotionConfig reducedMotion="user">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
        <a href="#main" className="sr-only z-[100] rounded-full bg-white px-4 py-2 text-black focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-accent to-accent-2" aria-hidden="true" />
        <CursorGlow />
        <Navbar />
        <main id="main" className="relative z-10">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <CareerObjective />
          <Services />
          <Contact />
        </main>
        <Footer />
      </motion.div>
    </MotionConfig>
  )
}
