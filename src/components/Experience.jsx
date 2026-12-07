import { timeline } from '../data/portfolio'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="exp-title">
      <div className="container-x">
        <SectionHeading id="exp-title" eyebrow="04 — Journey" title="Professional experience." />
        <ol className="relative ml-4 border-l border-line md:ml-6">
          {timeline.map((item, i) => {
            const Icon = item.icon
            return (
              <li key={item.title} className="relative pb-14 pl-8 last:pb-0 md:pl-12">
                <span className="absolute -left-[21px] top-0 grid h-10 w-10 place-items-center rounded-full border border-line bg-bg text-accent shadow-[0_0_24px_-4px_rgba(109,141,255,0.6)]">
                  <Icon className="h-5 w-5" />
                </span>
                <Reveal delay={i * 0.05}>
                  <div className="card max-w-3xl p-6 md:p-8">
                    <p className="eyebrow mb-3">{item.label}</p>
                    <h3 className="text-xl font-semibold tracking-tight md:text-2xl">{item.title}</h3>
                    {item.place && <p className="mt-2 text-muted">{item.place}</p>}
                    {item.period && <p className="mt-1 font-mono text-xs text-accent">{item.period}</p>}
                    {item.points.length > 0 && (
                      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                        {item.points.map(({ icon: PI, text }) => (
                          <li key={text} className="flex items-start gap-3 rounded-xl border border-line bg-white/[0.02] p-4 text-sm text-zinc-300">
                            <PI className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                            {text}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
