import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, children, id }) {
  return (
    <Reveal className="mb-14 max-w-2xl md:mb-20">
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h2 id={id} className="text-3xl font-semibold tracking-tight md:text-5xl">
        {title}
      </h2>
      {children && <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">{children}</p>}
    </Reveal>
  )
}
