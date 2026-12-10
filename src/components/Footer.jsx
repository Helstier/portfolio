import SocialLinks from './SocialLinks'

export default function Footer({ profile }) {
  const { name, socials } = profile
  return (
    <footer className="border-t border-zinc-200 px-4 py-8 dark:border-zinc-800">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">© {new Date().getFullYear()} {name}. Built with React, Vite and Tailwind CSS.</p>
        <SocialLinks socials={socials} />
      </div>
    </footer>
  )
}
