import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import SectionHeading from './SectionHeading'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'

export default function Projects({ projects }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [selected, setSelected] = useState(null)

  const categories = useMemo(() => ['All', ...new Set(projects.map((p) => p.category))], [projects])

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return projects.filter(({ title, summary, tags, category: c }) => {
      const matchesCategory = category === 'All' || c === category
      const matchesText = `${title} ${summary} ${tags.join(' ')}`.toLowerCase().includes(q)
      return matchesCategory && matchesText
    })
  }, [projects, query, category])

  return (
    <section id="projects" className="scroll-mt-20 bg-zinc-50 px-4 py-20 dark:bg-zinc-900/40">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Projects" title="Selected work" subtitle="Class projects and design work. Open any card for details." />

        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                aria-pressed={c === category}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                  c === category
                    ? 'bg-brand-600 text-white'
                    : 'bg-zinc-200 text-zinc-800 hover:bg-zinc-300 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-4 py-2 md:w-72 dark:border-zinc-700 dark:bg-zinc-900">
            <Search size={16} className="text-zinc-500" />
            <span className="sr-only">Search projects</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title or tech"
              className="w-full bg-transparent text-sm outline-none placeholder:text-zinc-500"
            />
          </label>
        </div>

        {visible.length === 0 ? (
          <p className="text-zinc-600 dark:text-zinc-400">No projects match your search. Try another keyword or category.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((project) => (
              <ProjectCard key={project.id} project={project} onOpen={setSelected} />
            ))}
          </div>
        )}
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
