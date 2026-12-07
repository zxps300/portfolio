import { ArrowUp } from 'lucide-react'
import { profile } from '../data/portfolio'
import SocialLinks from './ui/SocialLinks'

export default function Footer() {
  return (
    <footer className="relative border-t border-line">
      <div className="container-x flex flex-col items-center gap-8 py-12 text-center md:flex-row md:justify-between md:text-left">
        <div>
          <p className="text-lg font-semibold">{profile.name}</p>
          <p className="mt-1 text-sm text-muted">{profile.tagline}</p>
        </div>
        <SocialLinks />
        <div className="flex items-center gap-5">
          <p className="text-sm text-muted">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <a
            href="#home"
            aria-label="Back to top"
            title="Back to top"
            className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white/[0.03] transition-all hover:-translate-y-1 hover:bg-white/10"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}
