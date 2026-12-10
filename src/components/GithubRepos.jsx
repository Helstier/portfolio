import { CircleAlert, RefreshCw } from 'lucide-react'
import SectionHeading from './SectionHeading'
import RepoCard from './RepoCard'
import useGithubRepos from '../hooks/useGithubRepos'

export default function GithubRepos({ username }) {
  const { status, repos, error, retry } = useGithubRepos(username)
  const shown = repos.filter((r) => !r.fork).slice(0, 6)

  return (
    <section id="github" className="scroll-mt-20 px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="GitHub" title="Latest repositories" subtitle={`Live from github.com/${username}`} />

        {status === 'loading' && (
          <div className="flex items-center gap-3 text-zinc-600 dark:text-zinc-400" role="status">
            <span className="size-5 animate-spin rounded-full border-2 border-brand-600 border-t-transparent" />
            Loading repositories…
          </div>
        )}

        {status === 'error' && (
          <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-red-300 bg-red-50 p-5 text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200" role="alert">
            <CircleAlert />
            <p className="flex-1">{error}</p>
            <button type="button" onClick={retry} className="inline-flex items-center gap-2 rounded-full bg-red-700 px-4 py-2 text-sm font-medium text-white hover:bg-red-800">
              <RefreshCw size={14} /> Try again
            </button>
          </div>
        )}

        {status === 'success' && shown.length === 0 && (
          <p className="text-zinc-600 dark:text-zinc-400">No public repositories yet.</p>
        )}

        {status === 'success' && shown.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((repo) => (
              <RepoCard key={repo.id} repo={repo} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
