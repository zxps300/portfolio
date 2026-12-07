import { Quote } from 'lucide-react'
import { careerObjective } from '../data/portfolio'
import Reveal from './ui/Reveal'

export default function CareerObjective() {
  return (
    <section id="objective" className="section !py-16 md:!py-24" aria-labelledby="objective-title">
      <div className="container-x">
        <Reveal>
          <figure className="card relative mx-auto max-w-4xl overflow-hidden p-8 text-center md:p-14">
            <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-accent-2/20 blur-[90px]" aria-hidden="true" />
            <Quote className="mx-auto mb-6 h-8 w-8 text-accent" strokeWidth={1.4} />
            <h2 id="objective-title" className="eyebrow mb-5">Career Objective</h2>
            <blockquote className="text-xl font-medium leading-relaxed tracking-tight md:text-3xl">
              <span className="gradient-text">{careerObjective}</span>
            </blockquote>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
