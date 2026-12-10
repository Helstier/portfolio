import SectionHeading from './SectionHeading'

export default function About({ profile }) {
  const { about, facts } = profile

  return (
    <section id="about" className="scroll-mt-20 px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="About" title="A bit about me" />
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="space-y-4 text-zinc-700 lg:col-span-3 dark:text-zinc-300">
            {about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <dl className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm lg:col-span-2 dark:border-zinc-800 dark:bg-zinc-900">
            {facts.map(({ id, label, value }) => (
              <div key={id}>
                <dt className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">{label}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
