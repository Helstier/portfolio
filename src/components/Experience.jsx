import { Briefcase, GraduationCap } from 'lucide-react'
import SectionHeading from './SectionHeading'

export default function Experience({ items }) {
  return (
    <section id="experience" className="scroll-mt-20 px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Experience" title="Leadership and education" />
        <ol className="relative max-w-3xl space-y-8 border-l-2 border-brand-700/30 pl-8 dark:border-brand-300/30">
          {items.map(({ id, kind, title, org, period, points }) => {
            const Icon = kind === 'education' ? GraduationCap : Briefcase
            return (
              <li key={id} className="relative">
                <span className="absolute -left-12.5 grid size-9 place-items-center rounded-full bg-brand-600 text-white">
                  <Icon size={18} />
                </span>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">{period}</p>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="font-medium text-brand-700 dark:text-brand-300">{org}</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-zinc-700 dark:text-zinc-300">
                  {points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
