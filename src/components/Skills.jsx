import { useState } from 'react'
import { motion } from 'framer-motion'
import { skillGroups } from '../data/portfolio'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

function SkillCard({ skill }) {
  const Icon = skill.icon
  return (
    <motion.li
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      className="group card flex items-center gap-3.5 p-4 hover:bg-surface"
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line bg-white/[0.04] text-muted transition-all duration-300 group-hover:border-accent/40 group-hover:bg-accent/10 group-hover:text-accent">
        <Icon className="h-5 w-5" />
      </span>
      <span className="text-sm font-medium">{skill.name}</span>
    </motion.li>
  )
}

export default function Skills() {
  const [tab, setTab] = useState('all')
  const groups = tab === 'all' ? skillGroups : skillGroups.filter((g) => g.title === tab)
  const tabs = ['all', ...skillGroups.map((g) => g.title)]

  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="pointer-events-none absolute inset-x-0 top-1/2 -z-0 mx-auto h-72 max-w-3xl -translate-y-1/2 rounded-full bg-accent-2/10 blur-[120px]" aria-hidden="true" />
      <div className="container-x relative">
        <SectionHeading id="skills-title" eyebrow="02 — Skills" title="The tools behind the work.">
          A categorized look at the technologies and skills I work with.
        </SectionHeading>

        <Reveal className="mb-10">
          <div role="group" aria-label="Filter skills by category" className="inline-flex max-w-full flex-wrap gap-1 rounded-full border border-line bg-white/[0.03] p-1">
            {tabs.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={tab === t}
                onClick={() => setTab(t)}
                className={`relative cursor-pointer rounded-full px-4 py-1.5 text-sm capitalize transition-colors ${tab === t ? 'text-black' : 'text-muted hover:text-white'}`}
              >
                {tab === t && (
                  <motion.span layoutId="skill-tab" className="absolute inset-0 rounded-full bg-white" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                )}
                <span className="relative">{t === 'all' ? 'All' : t}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <div className={`grid gap-6 ${tab === 'all' ? 'md:grid-cols-2' : 'max-w-xl'}`}>
          {groups.map((g, gi) => (
            <Reveal key={g.title} delay={gi * 0.08}>
              <div className="card h-full p-6">
                <h3 className="text-lg font-semibold">{g.title}</h3>
                <p className="mb-5 mt-1 text-sm text-muted">{g.description}</p>
                <ul className="grid gap-3">
                  {g.skills.map((s) => <SkillCard key={s.name} skill={s} />)}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
