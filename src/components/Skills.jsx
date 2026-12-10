import { Cloud, Code, Cpu, Database, Palette, Terminal } from 'lucide-react'
import SectionHeading from './SectionHeading'
import Tag from './Tag'

const icons = { code: Code, database: Database, cloud: Cloud, palette: Palette, terminal: Terminal, cpu: Cpu }

export default function Skills({ skills }) {
  return (
    <section id="skills" className="scroll-mt-20 bg-zinc-50 px-4 py-20 dark:bg-zinc-900/40">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Skills" title="Tech stack" subtitle="Tools and technologies I use in class projects and side work." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map(({ id, title, icon, items }) => {
            const Icon = icons[icon] ?? Code
            return (
              <article key={id} className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <div className="mb-4 flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-brand-700/10 text-brand-700 dark:bg-brand-300/15 dark:text-brand-300">
                    <Icon size={20} />
                  </span>
                  <h3 className="font-semibold">{title}</h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <li key={item}><Tag>{item}</Tag></li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
