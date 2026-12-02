import { useEffect, useState } from 'react'
import { siteConfig } from '../config'

// Only the fields we use from the GitHub API response
export interface GitHubRepo {
  id: number
  name: string
  description: string | null
  html_url: string
  homepage: string | null
  language: string | null
  topics: string[]
  stargazers_count: number
  pushed_at: string
  fork: boolean
  archived: boolean
}

type RepoState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'success'; repos: GitHubRepo[] }

const API_URL = `https://api.github.com/users/${siteConfig.githubUser}/repos?per_page=100&sort=pushed`
const CACHE_KEY = 'portfolio-repos'

// Cache for the current browser tab, so reloads don't use up the API rate limit
function readCache(): GitHubRepo[] | null {
  try {
    const cached = sessionStorage.getItem(CACHE_KEY)
    return cached ? (JSON.parse(cached) as GitHubRepo[]) : null
  } catch {
    return null
  }
}

function writeCache(repos: GitHubRepo[]) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(repos))
  } catch {
    // Ignore storage errors
  }
}

function prepareRepos(repos: GitHubRepo[]): GitHubRepo[] {
  const excluded = siteConfig.excludedRepos.map((name) => name.toLowerCase())
  const isFeatured = (repo: GitHubRepo) =>
    repo.topics.includes(siteConfig.featuredTopic)

  return repos
    .filter((repo) => !repo.fork && !repo.archived)
    .filter((repo) => !excluded.includes(repo.name.toLowerCase()))
    .sort((a, b) => {
      // Featured first, then most recently pushed
      if (isFeatured(a) !== isFeatured(b)) return isFeatured(a) ? -1 : 1
      return Date.parse(b.pushed_at) - Date.parse(a.pushed_at)
    })
}

export function useGitHubRepos(): RepoState {
  const [state, setState] = useState<RepoState>(() => {
    const cached = readCache()
    return cached ? { status: 'success', repos: cached } : { status: 'loading' }
  })

  useEffect(() => {
    // Already loaded from the cache in useState above
    if (readCache()) return

    const controller = new AbortController()

    fetch(API_URL, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error(`GitHub API ${response.status}`)
        return response.json() as Promise<GitHubRepo[]>
      })
      .then((data) => {
        const repos = prepareRepos(data)
        writeCache(repos)
        setState({ status: 'success', repos })
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return
        console.error(error)
        setState({ status: 'error' })
      })

    return () => controller.abort()
  }, [])

  return state
}
