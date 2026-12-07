import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { GithubIcon } from './ui/BrandIcons'
import { ExternalLink } from 'lucide-react'
import { Thumb, StatusBadge } from './ProjectCard'

export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null)
  const [lightbox, setLightbox] = useState(null)

  useEffect(() => {
    if (!project) { setLightbox(null); return }
    const prev = document.activeElement
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (lightbox) setLightbox(null)
        else onClose()
      }
      if (e.key === 'Tab') { // simple focus trap
        const f = document.querySelectorAll('[data-modal] a, [data-modal] button')
        if (!f.length) return
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      prev?.focus?.()
    }
  }, [project, onClose, lightbox])

  const modal = (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[80] grid place-items-center p-4"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
          <motion.div
            data-modal
            role="dialog" aria-modal="true" aria-labelledby="modal-title"
            initial={{ opacity: 0, y: 30, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-line bg-surface shadow-2xl"
          >
            <button ref={closeRef} type="button" onClick={onClose} aria-label="Close project details"
              className="absolute right-4 top-4 z-10 grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-line bg-black/50 backdrop-blur hover:bg-black/70">
              <X className="h-4 w-4" />
            </button>
            <Thumb project={project} className="aspect-[16/8]" />
            <div className="p-6 md:p-8">
              <div className="mb-2 flex flex-wrap items-center gap-3">
                <p className="eyebrow">{project.type}</p>
                <StatusBadge status={project.status} />
              </div>
              <h3 id="modal-title" className="text-2xl font-semibold tracking-tight">{project.title}</h3>

              <h4 className="mb-2 mt-6 text-sm font-medium text-muted">Overview</h4>
              <p className="leading-relaxed text-zinc-300">{project.overview}</p>

              <h4 className="mb-2 mt-6 text-sm font-medium text-muted">Problem addressed</h4>
              <p className="leading-relaxed text-zinc-300">{project.problem}</p>

              <h4 className="mb-3 mt-7 text-sm font-medium text-muted">Key features</h4>
              <ul className="grid gap-2 sm:grid-cols-2">
                {project.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" /> {f}
                  </li>
                ))}
              </ul>

              <h4 className="mb-3 mt-7 text-sm font-medium text-muted">Technologies</h4>
              <ul className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <li key={t} className="rounded-full border border-line bg-white/[0.04] px-3 py-1 font-mono text-xs text-zinc-300">{t}</li>
                ))}
              </ul>

              {project.screenshots.length > 0 && (
                <>
                  <h4 className="mb-3 mt-7 text-sm font-medium text-muted">Screenshots <span className="font-normal text-zinc-500">(click to enlarge)</span></h4>
                  <ul className={`grid gap-3 ${project.screenshotLayout === 'portrait' ? 'grid-cols-3' : 'grid-cols-1 sm:grid-cols-2'}`}>
                    {project.screenshots.map((src, i) => (
                      <li key={src} className="overflow-hidden rounded-xl border border-line bg-white/[0.03]">
                        <button
                          type="button"
                          onClick={() => setLightbox(src)}
                          aria-label={`View ${project.title} screenshot ${i + 1} full size`}
                          className={`group block w-full cursor-zoom-in overflow-hidden ${project.screenshotLayout === 'portrait' ? 'aspect-[9/19]' : 'aspect-[16/10]'}`}
                        >
                          <img
                            src={src}
                            alt={`${project.title} screenshot ${i + 1}`}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                          />
                        </button>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              <div className="mt-8 flex flex-wrap gap-3">
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary !py-2.5">
                    Live demo <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !py-2.5">
                    <GithubIcon className="h-4 w-4" /> GitHub
                  </a>
                )}
                <button type="button" onClick={onClose} className="btn btn-ghost !py-2.5">Close</button>
              </div>
            </div>
          </motion.div>
          {lightbox && (
            <div
              className="fixed inset-0 z-[90] grid place-items-center bg-black/90 p-4 backdrop-blur-sm"
              onClick={() => setLightbox(null)}
            >
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close enlarged screenshot"
                className="absolute right-4 top-4 grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-white/20 bg-black/60 text-white hover:bg-black/80"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={lightbox}
                alt={`${project.title} full screenshot`}
                className="max-h-[90vh] max-w-[94vw] rounded-2xl border border-white/15 object-contain shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )

  return typeof document !== 'undefined' ? createPortal(modal, document.body) : null
}
