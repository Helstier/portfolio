import Tag from './Tag'

export default function ProjectCard({ project, onOpen }) {
  const { title, summary, tags, category, cover, accent } = project

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
      <div className={`grid h-36 place-items-center bg-linear-to-br ${accent} text-5xl font-extrabold text-white/90`} aria-hidden="true">
        {cover}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">{category}</p>
        <h3 className="mt-1 text-lg font-semibold">{title}</h3>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{summary}</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li key={tag}><Tag>{tag}</Tag></li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => onOpen(project)}
          className="mt-auto self-start pt-4 text-sm font-semibold text-brand-700 hover:underline dark:text-brand-300"
        >
          View details →
        </button>
      </div>
    </article>
  )
}
