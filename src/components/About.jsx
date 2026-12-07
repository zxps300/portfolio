import { about, profile } from '../data/portfolio'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import ProfileImage from './ui/ProfileImage'

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container-x">
        <SectionHeading id="about-title" eyebrow="01 — About" title="A Little About Me" />
        <div className="grid items-start gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal className="lg:sticky lg:top-28">
            <ProfileImage src={profile.photo} className="mx-auto aspect-square w-full max-w-md" />
          </Reveal>
          <div>
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className="mb-6 text-lg leading-relaxed text-zinc-300">{p}</p>
              </Reveal>
            ))}
            <Reveal delay={0.1}>
              <p className="mb-10 text-lg leading-relaxed text-zinc-300">{profile.goal}</p>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2">
              {about.highlights.map(({ icon: Icon, title, text }, i) => (
                <Reveal key={title} delay={0.06 * i}>
                  <div className="card h-full p-6 hover:bg-surface">
                    <div className="mb-4 grid h-10 w-10 place-items-center rounded-xl border border-line bg-white/[0.04] text-accent">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mb-2 font-medium">{title}</h3>
                    <p className="text-sm leading-relaxed text-muted">{text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
