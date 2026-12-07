import { Terminal } from 'lucide-react'
import { profile } from '../../data/portfolio'

/* Shows your photo when profile.photo is set in data/portfolio.js,
   or a clean developer profile card when no photo is uploaded yet. */
export default function ProfileImage({ src, className = '' }) {
  if (src) {
    return (
      <div className={`relative overflow-hidden rounded-3xl border border-line bg-surface ${className}`}>
        <img src={src} alt={`Portrait of ${profile.name}`} loading="lazy" decoding="async" className="h-full w-full object-cover" />
      </div>
    )
  }

  return (
    <div className={`relative flex flex-col justify-between overflow-hidden rounded-3xl border border-line bg-surface p-6 ${className}`}>
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_15%,rgba(109,141,255,0.22),transparent_55%),radial-gradient(circle_at_85%_90%,rgba(139,92,246,0.22),transparent_55%)]"
        aria-hidden="true"
      />

      {/* Window bar */}
      <div className="relative flex items-center justify-between border-b border-line pb-4">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        </div>
        <span className="flex items-center gap-1.5 font-mono text-[11px] text-muted">
          <Terminal className="h-3.5 w-3.5 text-accent" />
          developer.json
        </span>
      </div>

      {/* Monogram + code-style summary */}
      <div className="relative my-auto py-6">
        <div className="mb-6 flex items-center gap-4">
          <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-white/15 bg-gradient-to-br from-accent/30 to-accent-2/30 text-xl font-semibold tracking-tight text-white shadow-lg">
            BL
          </div>
          <div>
            <p className="font-semibold tracking-tight text-white">{profile.name}</p>
            <p className="text-xs text-muted">BS Computer Science · Graduate</p>
          </div>
        </div>

        <pre className="overflow-x-auto rounded-2xl border border-line bg-black/35 p-4 font-mono text-xs leading-relaxed text-zinc-300">
{`{
  "role": "Software Developer",
  "focus": [
    "Web Applications",
    "System Development",
    "Mobile Apps",
    "UI/UX Design"
  ],
  "stack": [
    "Laravel", "React",
    "Java", "Firebase"
  ],
  "status": "Open to work"
}`}
        </pre>
      </div>

      <div className="relative flex items-center justify-between border-t border-line pt-4 font-mono text-[11px] text-muted">
        <span>BISU – Balilihan</span>
        <span className="flex items-center gap-1.5 text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Available
        </span>
      </div>
    </div>
  )
}
