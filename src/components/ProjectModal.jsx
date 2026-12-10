import { useEffect, useRef } from 'react'
import { ExternalLink, Github, X } from 'lucide-react'
import Tag from './Tag'

export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null)

  // Escape closes the dialog, the page behind it can't scroll, focus moves into the dialog.
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [onClose])

  const { title, category, description, features, tags, repo, live, cover, accent } = project

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl dark:bg-zinc-900"
      >
        <div className={`relative grid h-32 place-items-center bg-linear-to-br ${accent} text-5xl font-extrabold text-white/90`}>
          <span aria-hidden="true">{cover}</span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="absolute right-3 top-3 rounded-full bg-black/40 p-2 text-white hover:bg-black/60"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">{category}</p>
          <h3 id="project-title" className="mt-1 text-2xl font-bold">{title}</h3>
          <p className="mt-3 text-zinc-700 dark:text-zinc-300">{description}</p>

          <h4 className="mt-5 font-semibold">Highlights</h4>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-zinc-700 dark:text-zinc-300">
            {features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>

          <ul className="mt-5 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li key={tag}><Tag>{tag}</Tag></li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-3">
            {repo && (
              <a href={repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200">
                <Github size={16} /> Source code
              </a>
            )}
            {live && (
              <a href={live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-700">
                <ExternalLink size={16} /> View project
              </a>
            )}
            {!repo && !live && <p className="text-sm text-zinc-500 dark:text-zinc-400">Links for this project are not public yet.</p>}
          </div>
        </div>
      </div>
    </div>
  )
}
