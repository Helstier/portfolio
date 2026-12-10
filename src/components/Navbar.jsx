import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

export default function Navbar({ name, links, active, theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)

  const linkClass = (id) =>
    `rounded-md px-3 py-2 text-sm font-medium transition ${
      active === id
        ? 'text-brand-700 dark:text-brand-300'
        : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white'
    }`

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3" aria-label="Main">
        <a href="#home" className="text-lg font-bold tracking-tight">
          {name}
          <span className="text-brand-600 dark:text-brand-300">.</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={active === id ? 'true' : undefined} className={linkClass(id)}>
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="rounded-lg border border-zinc-300 p-2 hover:bg-zinc-100 lg:hidden dark:border-zinc-700 dark:hover:bg-zinc-800"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="border-t border-zinc-200 px-4 pb-3 lg:hidden dark:border-zinc-800">
          {links.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => setOpen(false)} className={`block ${linkClass(id)}`}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
