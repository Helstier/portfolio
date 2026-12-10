export default function Tag({ children }) {
  return (
    <span className="rounded-full bg-brand-700/10 px-3 py-0.5 text-xs font-medium text-brand-700 dark:bg-brand-300/15 dark:text-brand-300">
      {children}
    </span>
  )
}
