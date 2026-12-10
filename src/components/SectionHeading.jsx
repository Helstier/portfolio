export default function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <header className="mb-10 max-w-2xl">
      <p className="text-sm font-semibold uppercase tracking-widest text-brand-700 dark:text-brand-300">{eyebrow}</p>
      <h2 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-zinc-600 dark:text-zinc-400">{subtitle}</p>}
    </header>
  )
}
