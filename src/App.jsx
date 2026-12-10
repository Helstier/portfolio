import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import GithubRepos from './components/GithubRepos'
import Contact from './components/Contact'
import Footer from './components/Footer'
import useTheme from './hooks/useTheme'
import useActiveSection from './hooks/useActiveSection'
import { profile, navLinks, skills, timeline, projects } from './data/portfolio'

// Defined once at module level so the observer hook gets a stable array.
const sectionIds = navLinks.map(({ id }) => id)

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const active = useActiveSection(sectionIds)

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-zinc-900">
        Skip to content
      </a>
      <Navbar name={profile.shortName} links={navLinks} active={active} theme={theme} onToggleTheme={toggleTheme} />
      <main id="main">
        <Hero profile={profile} />
        <About profile={profile} />
        <Skills skills={skills} />
        <Experience items={timeline} />
        <Projects projects={projects} />
        <GithubRepos username={profile.githubUser} />
        <Contact profile={profile} />
      </main>
      <Footer profile={profile} />
    </>
  )
}
