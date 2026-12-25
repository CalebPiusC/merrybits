import {
  GitHubUser,
  GitHubRepo,
  GitHubContribution,
  GitHubPullRequest,
  GitHubIssue,
  GitHubLanguage,
  GitHubStats,
} from "@/types"

// Date range for 2026 analysis
const YEAR_START = new Date("2026-01-01T00:00:00Z")
const YEAR_END = new Date("2026-12-25T23:59:59Z")

async function githubFetch<T>(endpoint: string): Promise<T> {
  const res = await fetch(`https://api.github.com${endpoint}`, {
    headers: {
      Accept: "application/vnd.github+json",
      "User-Agent": "MerryBits",
    },
    cache: "no-store",
  })
  if (!res.ok) {
    throw new Error(`GitHub API error: ${res.status} ${res.statusText}`)
  }
  return res.json()
}

export async function fetchGitHubStats(username: string): Promise<GitHubStats> {
  // Fetch user profile
  const user = await githubFetch<GitHubUser>(`/users/${username}`)

  // Fetch repositories
  const repos = await githubFetch<GitHubRepo[]>(`/users/${username}/repos?per_page=100&sort=updated`)

  // Fetch pull requests (from user's owned repos)
  const pullRequests: GitHubPullRequest[] = []
  const issues: GitHubIssue[] = []

  for (const repo of repos.slice(0, 10)) {
    try {
      const prs = await githubFetch<GitHubPullRequest[]>(
        `/repos/${repo.full_name}/pulls?state=all&per_page=50`
      )
      pullRequests.push(
        ...prs.map((pr) => ({
          ...pr,
          user: { login: pr.user.login },
          repo: { full_name: repo.full_name },
        }))
      )
    } catch {
      // Skip repos we can't access
    }
    try {
      const repoIssues = await githubFetch<GitHubIssue[]>(
        `/repos/${repo.full_name}/issues?state=all&per_page=50`
      )
      issues.push(
        ...repoIssues
          .filter((issue) => !("pull_request" in issue))
          .map((issue) => ({
            id: issue.id,
            number: issue.number,
            title: issue.title,
            state: issue.state,
            created_at: issue.created_at,
            merged_at: null,
            closed_at: issue.closed_at,
            html_url: issue.html_url,
            user: { login: issue.user.login },
            repo: { full_name: repo.full_name },
          }))
      )
    } catch {
      // Skip repos we can't access
    }
  }

  // Fetch contribution data from GitHub GraphQL contribution graph
  // Fallback: use events API for contribution-like data
  let contributions: GitHubContribution[] = []
  try {
    const events = await githubFetch<any[]>(`/users/${username}/events/public?per_page=100`)
    const dayMap = new Map<string, number>()
    for (const event of events) {
      const date = new Date(event.created_at).toISOString().split("T")[0]
      dayMap.set(date, (dayMap.get(date) ?? 0) + 1)
    }
    contributions = Array.from(dayMap.entries()).map(([date, count]) => ({
      date,
      count,
    }))
  } catch {
    // contributions stays empty
  }

  // Fetch languages from repos
  const languages: GitHubLanguage[] = repos.map((r) => ({
    name: r.language ?? "Unknown",
    size: r.size,
  }))

  // Build stats using the same logic as statistics.ts
  const filteredContributions = contributions.filter((c) => {
    const date = new Date(c.date)
    return date >= YEAR_START && date <= YEAR_END
  })

  const totalContributions = filteredContributions.reduce((sum, c) => sum + c.count, 0)
  const activeDays = filteredContributions.filter((c) => c.count > 0).length

  // Calculate longest streak
  let maxStreak = 0
  let currentStreak = 0
  let prevDate: Date | null = null
  const sorted = [...filteredContributions]
    .filter((c) => c.count > 0)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
  for (const c of sorted) {
    const date = new Date(c.date)
    if (prevDate) {
      const diffDays = (date.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24)
      if (diffDays === 1) {
        currentStreak++
      } else if (diffDays > 1) {
        maxStreak = Math.max(maxStreak, currentStreak)
        currentStreak = 1
      }
    } else {
      currentStreak = 1
    }
    prevDate = date
  }
  const longestStreak = Math.max(maxStreak, currentStreak)

  // Most active month
  const monthMap = new Map<string, number>()
  filteredContributions.forEach((c) => {
    const date = new Date(c.date)
    const month = date.toLocaleString("default", { month: "long" })
    monthMap.set(month, (monthMap.get(month) ?? 0) + c.count)
  })
  const mostActiveMonth = Array.from(monthMap.entries()).sort((a, b) => b[1] - a[1])[0]?.[0] || ""

  // Most active day
  const dayMap = new Map<string, number>()
  filteredContributions.forEach((c) => {
    const date = new Date(c.date)
    const day = date.toLocaleDateString("en-US", { weekday: "long" })
    dayMap.set(day, (dayMap.get(day) ?? 0) + c.count)
  })
  const mostActiveDay = Array.from(dayMap.entries()).sort((a, b) => b[1] - a[1])[0]?.[0] || ""

  const reposCreatedIn2026 = repos.filter((r) => new Date(r.created_at).getFullYear() === 2026).length
  const totalStars = repos.reduce((sum, r) => sum + r.stargazers_count, 0)
  const totalForks = repos.reduce((sum, r) => sum + r.forks_count, 0)

  const prStats = {
    opened: pullRequests.filter((pr) => pr.state === "open").length,
    merged: pullRequests.filter((pr) => pr.state === "closed" && pr.merged_at).length,
    total: pullRequests.length,
  }

  const issueStats = {
    opened: issues.filter((i) => i.state === "open").length,
    closed: issues.filter((i) => i.state === "closed").length,
    total: issues.length,
  }

  // Top languages by size
  const langSizeMap = new Map<string, number>()
  for (const repo of repos) {
    if (repo.language) {
      langSizeMap.set(repo.language, (langSizeMap.get(repo.language) ?? 0) + repo.size)
    }
  }
  const topLanguages = Array.from(langSizeMap.entries())
    .map(([name, size]) => ({ name, size }))
    .sort((a, b) => b.size - a.size)

  return {
    user,
    repos,
    contributions: filteredContributions,
    pullRequests,
    issues,
    languages: topLanguages,
    totalContributions,
    activeDays,
    longestStreak,
    mostActiveMonth,
    mostActiveDay,
    reposCreatedIn2026,
    totalStars,
    totalForks,
    prsOpened: prStats.opened,
    prsMerged: prStats.merged,
    issuesOpened: issueStats.opened,
    issuesClosed: issueStats.closed,
    topLanguages,
    technicalDiversity: topLanguages.length,
  }
}