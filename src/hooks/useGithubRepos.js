import { useEffect, useState } from 'react'

export default function useGithubRepos(username) {
  const [state, setState] = useState({ status: 'loading', repos: [], error: '' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      setState({ status: 'loading', repos: [], error: '' })
      try {
        const res = await fetch(
          `https://api.github.com/users/${username}/repos?sort=updated&per_page=30`,
          { signal: controller.signal },
        )
        if (!res.ok) {
          if (res.status === 403) throw new Error('GitHub rate limit reached. Please try again in a while.')
          if (res.status === 404) throw new Error(`GitHub user "${username}" was not found.`)
          throw new Error(`GitHub responded with status ${res.status}.`)
        }
        const data = await res.json()
        setState({ status: 'success', repos: data, error: '' })
      } catch (err) {
        if (err.name === 'AbortError') return // component unmounted or effect re-ran
        setState({ status: 'error', repos: [], error: err.message || 'Something went wrong.' })
      }
    }

    load()
    return () => controller.abort()
  }, [username, attempt])

  const retry = () => setAttempt((n) => n + 1)
  return { ...state, retry }
}
