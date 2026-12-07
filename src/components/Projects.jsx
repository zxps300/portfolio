import { useCallback, useState } from 'react'
import { projects } from '../data/portfolio'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'

export default function Projects() {
  const [selected, setSelected] = useState(null)
  const close = useCallback(() => setSelected(null), [])

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container-x">
        <SectionHeading id="projects-title" eyebrow="03 — Projects" title="Featured projects.">
          A selection of systems, apps and concepts I’ve worked on. Concepts are labeled as such.
        </SectionHeading>
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={(i % 2) * 0.08}>
              <ProjectCard project={p} onOpen={setSelected} />
            </Reveal>
          ))}
        </div>
      </div>
      <ProjectModal project={selected} onClose={close} />
    </section>
  )
}
