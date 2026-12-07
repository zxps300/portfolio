import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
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
  return (
    <div className={`relative w-full overflow-hidden ${className}`}>
      {project.image ? (
        <img src={project.image} alt={`${project.title} cover`} loading="lazy" decoding="async" className="h-full w-full object-cover" />
      ) : (
        <div
          className="relative grid h-full w-full place-items-center"
          style={{
            background: `radial-gradient(circle at 25% 20%, hsla(${h},90%,65%,0.35), transparent 55%), radial-gradient(circle at 85% 90%, hsla(${h + 50},90%,60%,0.3), transparent 55%), #121216`,
          }}
        >
          <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.06)_1px,transparent_1px)] [background-size:28px_28px]" />
          <div className="relative grid h-16 w-16 place-items-center rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur">
            <Icon className="h-8 w-8 text-white/80" strokeWidth={1.4} />
          </div>
          <span className="absolute bottom-3 left-3 rounded-full border border-line bg-black/40 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-muted backdrop-blur">
            Placeholder thumbnail
          </span>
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
