import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown, Mail } from 'lucide-react'
import { profile } from '../data/portfolio'
import ParticleField from './ui/ParticleField'
import Typewriter from './ui/Typewriter'
import SocialLinks from './ui/SocialLinks'
import ProfileImage from './ui/ProfileImage'

const ease = [0.22, 1, 0.36, 1]
const up = (d) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay: d, ease },
})

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pb-24 pt-32 md:pt-28" aria-label="Introduction">
      {/* ambient background */}
      <div className="absolute inset-0 grid-bg" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-40 top-0 h-[520px] w-[520px] rounded-full bg-accent/20 blur-[140px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-40 top-40 h-[480px] w-[480px] rounded-full bg-accent-2/20 blur-[140px]" aria-hidden="true" />
      <ParticleField />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg to-transparent" aria-hidden="true" />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.25fr_0.75fr]">
        <div>
          <motion.div {...up(0.1)} className="mb-7 inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.04] py-1.5 pl-2 pr-4 text-xs text-muted backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for software development opportunities
          </motion.div>

          <motion.p {...up(0.2)} className="mb-4 font-mono text-sm text-muted">
            Hi, I’m <span className="text-white">{profile.name}</span>
          </motion.p>

          <motion.h1 {...up(0.3)} className="text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            <span className="gradient-text">Turning Ideas Into Digital Solutions.</span>
          </motion.h1>

          <motion.p {...up(0.45)} className="mt-6 h-8 font-mono text-base text-accent sm:text-lg">
            <span className="text-muted">&gt; </span>
            <Typewriter words={profile.roles} />
          </motion.p>

          <motion.p {...up(0.55)} className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            {profile.heroIntro}
          </motion.p>

          <motion.div {...up(0.65)} className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary group">
              View My Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#contact" className="btn btn-ghost">
              <Mail className="h-4 w-4" /> Let’s Connect
            </a>
          </motion.div>

          <motion.div {...up(0.75)} className="mt-10">
            <SocialLinks />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4, ease }}
          className="relative mx-auto w-full max-w-sm lg:max-w-none"
        >
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-accent/30 via-transparent to-accent-2/30 blur-2xl" aria-hidden="true" />
          <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
            <ProfileImage src={profile.photo} className="aspect-[4/5] w-full" />
          </motion.div>
          <div className="card absolute -bottom-5 -left-3 hidden !bg-surface/80 px-4 py-3 text-xs sm:block">
            <p className="font-mono text-muted">Graduate</p>
            <p className="font-medium">BS Computer Science</p>
          </div>
        </motion.div>
      </div>

      <a href="#about" aria-label="Scroll to About section" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-muted transition-colors hover:text-white sm:flex">
        <span className="relative h-9 w-[22px] rounded-full border border-white/25">
          <span className="scroll-dot absolute left-1/2 top-2 h-1.5 w-1 -translate-x-1/2 rounded-full bg-white" />
        </span>
        <ChevronDown className="h-4 w-4" />
      </a>
    </section>
  )
}
