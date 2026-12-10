import { ExternalLink, Star } from 'lucide-react'

export default function RepoCard({ repo }) {
  const { name, description, language, stargazers_count, html_url, pushed_at } = repo
  const updated = new Date(pushed_at).toLocaleDateString('en-PH', { month: 'short', year: 'numeric' })

  return (
    <article className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <h3 className="break-words font-semibold">{name}</h3>
      <p className="mt-2 flex-1 text-sm text-zinc-600 dark:text-zinc-400">{description ?? 'No description provided.'}</p>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-500 dark:text-zinc-400">
        {language && <span>{language}</span>}
        <span className="inline-flex items-center gap-1"><Star size={13} /> {stargazers_count}</span>
        <span>Updated {updated}</span>
        <a href={html_url} target="_blank" rel="noreferrer" aria-label={`Open ${name} on GitHub`} className="ml-auto inline-flex items-center gap-1 font-semibold text-brand-700 hover:underline dark:text-brand-300">
          View <ExternalLink size={13} />
        </a>
      </div>
    </article>
  )
}
