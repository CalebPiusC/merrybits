import { GitHubStats, GitHubUser, GitHubRepo, GitHubContribution, GitHubPullRequest, GitHubIssue, GitHubLanguage } from "@/types"

// Date range for 2026 analysis
const YEAR_START = new Date("2026-01-01T00:00:00Z")
const YEAR_END = new Date("2026-12-25T23:59:59Z")

/**
 * Filters contributions to only include those within the 2026 analysis period
 */
export function filterContributionsByYear(
  contributions: GitHubContribution[]
): GitHubContribution[] {
  return contributions.filter((c) => {
    const date = new Date(c.date)
    return date >= YEAR_START && date <= YEAR_END
  })
}

/**
 * Calculates total contributions from contribution data
 */
export function calculateTotalContributions(
  contributions: GitHubContribution[]
): number {
  return contributions.reduce((sum, c) => sum + c.count, 0)
}

/**
 * Calculates the number of active contribution days
 */
export function calculateActiveDays(
  contributions: GitHubContribution[]
): number {
  return contributions.filter((c) => c.count > 0).length
}

/**
 * Calculates the longest contribution streak
 */
export function calculateLongestStreak(
  contributions: GitHubContribution[]
): number {
  let maxStreak = 0
  let currentStreak = 0
  let prevDate: Date | null = null

  const sorted = [...contributions]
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

  return Math.max(maxStreak, currentStreak)
}

/**
 * Calculates the most active month
 */
export function calculateMostActiveMonth(
  contributions: GitHubContribution[]
): string {
  const monthContributions = new Map<string, number>()
  contributions.forEach((c) => {
    const date = new Date(c.date)
    const month = date.toLocaleString("default", { month: "long" })
    monthContributions.set(month, (monthContributions.get(month) ?? 0) + c.count)
  })

  return Array.from(monthContributions.entries())
    .sort((a, b) => b[1] - a[1])[0]?.[0] || ""
}

/**
 * Calculates the most active day of the week
 */
export function calculateMostActiveDay(
  contributions: GitHubContribution[]
): string {
  const dayContributions = new Map<string, number>()
  contributions.forEach((c) => {
    const date = new Date(c.date)
    const day = date.toLocaleDateString("en-US", { weekday: "long" })
    dayContributions.set(day, (dayContributions.get(day) ?? 0) + c.count)
  })

  return Array.from(dayContributions.entries())
    .sort((a, b) => b[1] - a[1])[0]?.[0] || ""
}

/**
 * Calculates repositories created in 2026
 */
export function calculateReposCreatedIn2026(repos: GitHubRepo[]): number {
  return repos.filter((r) => {
    const date = new Date(r.created_at)
    return date.getFullYear() === 2026
  }).length
}

/**
 * Calculates total stars across all repositories
 */
export function calculateTotalStars(repos: GitHubRepo[]): number {
  return repos.reduce((sum, r) => sum + r.stargazers_count, 0)
}

/**
 * Calculates total forks across all repositories
 */
export function calculateTotalForks(repos: GitHubRepo[]): number {
  return repos.reduce((sum, r) => sum + r.forks_count, 0)
}

/**
 * Calculates pull request statistics
 */
export function calculatePRStats(pullRequests: GitHubPullRequest[]) {
  return {
    opened: pullRequests.filter((pr) => pr.state === "open").length,
    merged: pullRequests.filter(
      (pr) => pr.state === "closed" && pr.merged_at
    ).length,
    total: pullRequests.length,
  }
}

/**
 * Calculates issue statistics
 */
export function calculateIssueStats(issues: GitHubIssue[]) {
  return {
    opened: issues.filter((issue) => issue.state === "open").length,
    closed: issues.filter((issue) => issue.state === "closed").length,
    total: issues.length,
  }
}

/**
 * Calculates top languages by repository size weighting
 */
export function calculateTopLanguages(repos: GitHubRepo[]): GitHubLanguage[] {
  const languages = new Map<string, number>()
  for (const repo of repos) {
    if (repo.language) {
      languages.set(repo.language, (languages.get(repo.language) ?? 0) + repo.size)
    }
  }
  return Array.from(languages.entries())
    .map(([name, size]) => ({ name, size }))
    .sort((a, b) => b.size - a.size)
}

/**
 * Calculates technical diversity score
 */
export function calculateTechnicalDiversity(
  languages: GitHubLanguage[]
): number {
  return languages.length
}

/**
 * Builds complete GitHubStats from raw API data
 */
export function buildGitHubStats({
  user,
  repos,
  contributions,
  pullRequests,
  issues,
  languages,
}: {
  user: GitHubUser
  repos: GitHubRepo[]
  contributions: GitHubContribution[]
  pullRequests: GitHubPullRequest[]
  issues: GitHubIssue[]
  languages: GitHubLanguage[]
}): GitHubStats {
  const filteredContributions = filterContributionsByYear(contributions)
  const topLanguages = calculateTopLanguages(repos)
  const prStats = calculatePRStats(pullRequests)
  const issueStats = calculateIssueStats(issues)

  return {
    user,
    repos,
    contributions: filteredContributions,
    pullRequests,
    issues,
    languages: topLanguages,
    totalContributions: calculateTotalContributions(filteredContributions),
    activeDays: calculateActiveDays(filteredContributions),
    longestStreak: calculateLongestStreak(filteredContributions),
    mostActiveMonth: calculateMostActiveMonth(filteredContributions),
    mostActiveDay: calculateMostActiveDay(filteredContributions),
    reposCreatedIn2026: calculateReposCreatedIn2026(repos),
    totalStars: calculateTotalStars(repos),
    totalForks: calculateTotalForks(repos),
    prsOpened: prStats.opened,
    prsMerged: prStats.merged,
    issuesOpened: issueStats.opened,
    issuesClosed: issueStats.closed,
    topLanguages,
    technicalDiversity: calculateTechnicalDiversity(topLanguages),
  }
}
