import { Github, Linkedin, Mail } from 'lucide-react'

const icons = { github: Github, linkedin: Linkedin, email: Mail }

export default function SocialLinks({ socials }) {
  return (
    <ul className="flex items-center gap-3">
      {socials.map(({ id, label, href }) => {
        const Icon = icons[id] ?? Mail
        const external = !href.startsWith('mailto:')
        return (
          <li key={id}>
            <a
              href={href}
              aria-label={label}
              {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
              className="grid size-10 place-items-center rounded-full border border-zinc-300 text-zinc-700 transition hover:border-brand-600 hover:text-brand-700 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-brand-300 dark:hover:text-brand-300"
            >
              <Icon size={18} />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
