import { GitHubUser, GitHubRepo, GitHubContribution, GitHubPullRequest, GitHubIssue, GitHubStats, GitHubLanguage } from "@/types"
import { z } from "zod"
import { createClient } from "@octokit/rest"
import { formatDate, getInitials } from "@/lib/utils"

// Initialize GitHub client
const github = createClient({
  auth: process.env.GITHUB_API_KEY || "",
})

// Zod schemas for type safety
const userSchema = z.object({
  login: z.string(),
  id: z.number(),
  avatar_url: z.string(),
  name: z.string().nullable(),
  bio: z.string().nullable(),
  public_repos: z.number(),
  followers: z.number(),
  following: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
})

const repoSchema = z.object({
  id: z.number(),
  name: z.string(),
  full_name: z.string(),
  description: z.string().nullable(),
  html_url: z.string(),
  stargazers_count: z.number(),
  forks_count: z.number(),
  watchers_count: z.number(),
  language: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
  pushed_at: z.string().nullable(),
  size: z.number(),
  default_branch: z.string(),
  open_issues_count: z.number(),
  license: z.object({
    spdx_id: z.string(),
  }).nullable(),
})

const contributionSchema = z.object({
  date: z.string(),
  count: z.number(),
})

const pullRequestSchema = z.object({
  id: z.number(),
  number: z.number(),
  title: z.string(),
  state: z.string(),
  created_at: z.string(),
  merged_at: z.string().nullable(),
  closed_at: z.string().nullable(),
  html_url: z.string(),
  user: z.object({
    login: z.string(),
  }),
  repo: z.object({
    full_name: z.string(),
  }),
})

const issueSchema = z.object({
  id: z.number(),
  number: z.number(),
  title: z.string(),
  state: z.string(),
  created_at: z.string(),
  closed_at: z.string().nullable(),
  html_url: z.string(),
  user: z.object({
    login: z.string(),
  }),
  repo: z.object({
    full_name: z.string(),
  }),
})

const languageSchema = z.object({
  name: z.string(),
  size: z.number(),
})

// Fetches GitHub user data
export async function fetchGitHubUser(username: string): Promise<GitHubUser> {
  const response = await github.rest.users.getByUsername({
    username,
  })

  if (response.status === 404) {
    throw new Error("User not found")
  }

  if (response.status === 422) {
    throw new Error("Invalid username")
  }

  if (response.status === 403 && response.headers["x-ratelimit-remaining"] === "0") {
    throw new Error("Rate limit exceeded")
  }

  return userSchema.parse(response.data)
}

// Fetches repositories data
export async function fetchUserRepos(username: string): Promise<GitHubRepo[]> {
  const repos = await github.rest.repos.listForUser({
    username,
    per_page: 100,
  })

  return repos.data.map(repo => repoSchema.parse(repo))
}

// Fetches contribution data
export async function fetchContributions(username: string): Promise<GitHubContribution[]> {
  // GitHub contributions endpoint
  const contributions = await github.rest.users.getContributions({
    username,
  })

  return contributions.data.map(c => contributionSchema.parse(c))
}

// Fetches pull requests
export async function fetchPullRequests(username: string): Promise<GitHubPullRequest[]> {
  const { data } = await github.rest.pulls.list({
    owner: username,
    state: "all",
    per_page: 100,
  })

  return data.map(pr => pullRequestSchema.parse(pr))
}

// Fetches issues
export async function fetchIssues(username: string): Promise<GitHubIssue[]> {
  const { data } = await github.rest.issues.list({
    owner: username,
    state: "all",
    per_page: 100,
  })

  return data.map(issue => issueSchema.parse(issue))
}

// Fetches languages
export async function fetchLanguages(repos: GitHubRepo[]): Promise<GitHubLanguage[]> {
  const languages = new Map<string, number>()

  for (const repo of repos) {
    if (repo.language) {
      languages.set(repo.language, (languages.get(repo.language) ?? 0) + repo.size)
    }
  }

  return Array.from(languages.entries()).map(([name, size]) => languageSchema.parse({ name, size }))
}

// Fetches comprehensive stats
export async function fetchGitHubStats(username: string): Promise<GitHubStats> {
  const [user, repos, contributions, pullRequests, issues, languages] = await Promise.all([
    fetchGitHubUser(username),
    fetchUserRepos(username),
    fetchContributions(username),
    fetchPullRequests(username),
    fetchIssues(username),
    fetchLanguages(repos),
  ])

  const totalContributions = contributions.reduce((sum, c) => sum + c.count, 0)
  const activeDays = contributions.filter(c => c.count > 0).length
  const longestStreak = Math.max(...contributions.map(c => c.count))

  const monthContributions = new Map<string, number>()
  contributions.forEach(c => {
    const date = new Date(c.date)
    const month = date.toLocaleString("default", { month: "long" })
    monthContributions.set(month, (monthContributions.get(month) ?? 0) + c.count)
  })

  const mostActiveMonth = Array.from(monthContributions.entries())
    .sort((a, b) => b[1] - a[1])[0]?.[0] || ""

  const dayContributions = new Map<string, number>()
  contributions.forEach(c => {
    const date = new Date(c.date)
    const day = date.toLocaleDateString("en-US", { weekday: "long" })
    dayContributions.set(day, (dayContributions.get(day) ?? 0) + c.count)
  })

  const mostActiveDay = Array.from(dayContributions.entries())
    .sort((a, b) => b[1] - a[1])[0]?.[0] || ""

  const reposCreatedIn2026 = repos.filter(r => 
    new Date(r.created_at).getFullYear() === 2026
  ).length

  const totalStars = repos.reduce((sum, r) => sum + r.stargazers_count, 0)
  const totalForks = repos.reduce((sum, r) => sum + r.forks_count, 0)
  const prsOpened = pullRequests.filter(pr => pr.state === "open").length
  const prsMerged = pullRequests.filter(pr => pr.state === "closed" && pr.merged_at).length
  const issuesOpened = issues.filter(issue => issue.state === "open").length
  const issuesClosed = issues.filter(issue => issue.state === "closed").length

  const topLanguages = languages.slice(0, 5) as GitHubLanguage[]

  const technicalDiversity = Array.from(languages.keys()).length

  return {
    user,
    repos,
    contributions,
    pullRequests,
    issues,
    languages,
    totalContributions,
    activeDays,
    longestStreak,
    mostActiveMonth,
    mostActiveDay,
    reposCreatedIn2026,
    totalStars,
    totalForks,
    prsOpened,
    prsMerged,
    issuesOpened,
    issuesClosed,
    topLanguages,
    technicalDiversity,
  }
}