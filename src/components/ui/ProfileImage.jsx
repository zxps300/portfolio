import { User } from 'lucide-react'

/* Profile photo or a clearly-marked placeholder. Set profile.photo in data/portfolio.js. */
export default function ProfileImage({ src, className = '' }) {
  return (
    <div className={`relative overflow-hidden rounded-3xl border border-line bg-surface ${className}`}>
      {src ? (
        <img src={src} alt="Portrait of Bryan Lee J. Sugue" loading="lazy" decoding="async" className="h-full w-full object-cover" />
      ) : (
        <div className="relative grid h-full w-full place-items-center bg-[radial-gradient(circle_at_30%_20%,rgba(109,141,255,0.25),transparent_55%),radial-gradient(circle_at_80%_90%,rgba(139,92,246,0.25),transparent_55%)]">
          <div className="grid h-28 w-28 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white/40">
            <User className="h-14 w-14" strokeWidth={1.2} />
          </div>
          <span className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-line bg-black/40 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-muted backdrop-blur">
            Placeholder · Replace with your photo
          </span>
        </div>
      )}
    </div>
  )
}
