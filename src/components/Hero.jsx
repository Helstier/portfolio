import { ArrowRight } from 'lucide-react'
import SocialLinks from './SocialLinks'

export default function Hero({ profile }) {
  const { name, role, tagline, initials, location, socials } = profile

  return (
    <section id="home" className="scroll-mt-20 bg-linear-to-b from-brand-700/10 to-transparent px-4 py-20 sm:py-28 dark:from-brand-300/10">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1fr_auto]">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-700 dark:text-brand-300">{role}</p>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
            Hi, I'm <span className="text-brand-700 dark:text-brand-300">{name}</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-zinc-600 dark:text-zinc-300">{tagline}</p>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">{location}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-medium text-white hover:bg-brand-700">
              View my work <ArrowRight size={18} />
            </a>
            <a href="#contact" className="rounded-full border border-zinc-300 px-6 py-3 font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800">
              Contact me
            </a>
          </div>
          <div className="mt-8"><SocialLinks socials={socials} /></div>
        </div>

        <div
          className="mx-auto grid size-40 place-items-center rounded-full bg-linear-to-br from-brand-500 to-brand-900 text-5xl font-extrabold text-white shadow-xl ring-4 ring-brand-700/20 sm:size-56 sm:text-7xl dark:ring-brand-300/30"
          aria-hidden="true"
        >
          {initials}
        </div>
      </div>
    </section>
  )
}
