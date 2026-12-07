import { Mail, Phone } from 'lucide-react'
import { socials } from '../../data/portfolio'
import { GithubIcon, LinkedinIcon, FacebookIcon } from './BrandIcons'

const icons = { github: GithubIcon, linkedin: LinkedinIcon, facebook: FacebookIcon, email: Mail, phone: Phone }

export default function SocialLinks({ className = '' }) {
  return (
    <ul className={`flex items-center gap-3 ${className}`}>
      {socials.map(({ id, label, href }) => {
        const Icon = icons[id]
        const external = href.startsWith('http')
        return (
          <li key={id}>
            <a
              href={href}
              aria-label={label}
              title={label}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white/[0.03] text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
            >
              <Icon className="h-[18px] w-[18px]" />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
