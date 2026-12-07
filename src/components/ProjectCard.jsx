import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { GithubIcon } from './ui/BrandIcons'

/* Thumbnail: real image if project.image is set, else a generated, clearly-marked placeholder. */
export function StatusBadge({ status }) {
  return (
    <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-blue-200">
      {status}
    </span>
  )
}

export function Thumb({ project, className = '' }) {
  const Icon = project.icon
  const h = project.hue
  const showPhoneShowcase = !project.image && project.screenshotLayout === 'portrait' && project.screenshots?.length > 0
  return (
    <div className={`relative w-full overflow-hidden ${className}`}>
      {project.image ? (
        <img src={project.image} alt={`${project.title} cover`} loading="lazy" decoding="async" className="h-full w-full object-cover" />
      ) : showPhoneShowcase ? (
        <div
          className="relative flex h-full w-full items-center justify-center gap-3 px-6 py-4"
          style={{
            background: `radial-gradient(circle at 25% 20%, hsla(${h},85%,62%,0.32), transparent 55%), radial-gradient(circle at 80% 90%, hsla(${h + 45},85%,58%,0.25), transparent 55%), #111115`,
          }}
        >
          <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.06)_1px,transparent_1px)] [background-size:28px_28px]" />
          {project.screenshots.slice(0, 3).map((src, i) => (
            <div
              key={src}
              className={`relative h-[88%] aspect-[9/19] overflow-hidden rounded-xl border border-white/15 bg-black shadow-2xl ${
                i === 1 ? 'z-10 scale-105' : 'opacity-90'
              }`}
            >
              <img src={src} alt={`${project.title} screen ${i + 1}`} loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
            </div>
          ))}
        </div>
      ) : (
        <div
          className="relative flex h-full w-full flex-col justify-between p-5"
          style={{
            background: `radial-gradient(circle at 20% 15%, hsla(${h},85%,62%,0.30), transparent 55%), radial-gradient(circle at 85% 90%, hsla(${h + 45},85%,58%,0.25), transparent 55%), #111115`,
          }}
        >
          <div className="absolute inset-0 opacity-35 [background-image:linear-gradient(rgba(255,255,255,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.06)_1px,transparent_1px)] [background-size:28px_28px]" />
          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-white/25" />
              <span className="h-2 w-2 rounded-full bg-white/25" />
              <span className="h-2 w-2 rounded-full bg-white/25" />
            </div>
            <span className="rounded-full border border-white/10 bg-black/35 px-2.5 py-0.5 font-mono text-[10px] text-zinc-300 backdrop-blur">
              {project.type}
            </span>
          </div>
          <div className="relative my-auto flex items-center gap-4 py-2">
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-white/15 bg-white/[0.07] shadow-lg backdrop-blur">
              <Icon className="h-7 w-7 text-white/90" strokeWidth={1.5} />
            </div>
            <div className="min-w-0">
              <p className="truncate font-semibold tracking-tight text-white/95">{project.title}</p>
              <p className="mt-1 truncate font-mono text-[11px] text-zinc-400">
                {project.tech.slice(0, 3).join(' · ')}
              </p>
            </div>
          </div>
          <div className="relative flex flex-wrap gap-1.5">
            {project.features.slice(0, 2).map((f) => (
              <span key={f} className="rounded-md border border-white/10 bg-black/30 px-2 py-0.5 text-[10px] text-zinc-300 backdrop-blur">
                {f}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default function ProjectCard({ project, onOpen }) {
  const ref = useRef(null)
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const rx = useSpring(useTransform(my, [0, 1], [4, -4]), { stiffness: 200, damping: 20 })
  const ry = useSpring(useTransform(mx, [0, 1], [-4, 4]), { stiffness: 200, damping: 20 })
  const glow = useTransform([mx, my], ([x, y]) => `radial-gradient(360px circle at ${x * 100}% ${y * 100}%, rgba(109,141,255,0.14), transparent 60%)`)

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width)
    my.set((e.clientY - r.top) / r.height)
  }
  const onLeave = () => { mx.set(0.5); my.set(0.5) }

  return (
    <motion.article
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className="group card flex h-full flex-col overflow-hidden hover:bg-surface"
    >
      <motion.div className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: glow }} aria-hidden="true" />
      <div className="overflow-hidden">
        <Thumb project={project} className="aspect-[16/10] transition-transform duration-700 group-hover:scale-105" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <p className="eyebrow !text-[10px] !text-muted">{project.type}</p>
          <StatusBadge status={project.status} />
        </div>
        <h3 className="text-xl font-semibold leading-snug tracking-tight">{project.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
          {project.tech.map((t) => (
            <li key={t} className="rounded-full border border-line bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-300">{t}</li>
          ))}
        </ul>
        <div className="relative z-20 mt-auto flex flex-wrap gap-3 pt-6">
          <button type="button" onClick={() => onOpen(project)} className="btn btn-primary !px-5 !py-2.5" aria-label={`View project: ${project.title}`}>
            View Project <ArrowUpRight className="h-4 w-4" />
          </button>
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !px-5 !py-2.5" aria-label={`Live demo of ${project.title}`}>
              <ExternalLink className="h-4 w-4" /> Live Demo
            </a>
          )}
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !px-5 !py-2.5" aria-label={`${project.title} on GitHub`}>
              <GithubIcon className="h-4 w-4" /> GitHub
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}
