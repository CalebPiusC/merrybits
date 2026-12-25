export interface GitHubUser {
  login: string
  id: number
  avatar_url: string
  name: string | null
  bio: string | null
  public_repos: number
  followers: number
  following: number
  created_at: string
  updated_at: string
}

export interface GitHubRepo {
  id: number
  name: string
  full_name: string
  description: string | null
  html_url: string
  stargazers_count: number
  forks_count: number
  watchers_count: number
  language: string | null
  created_at: string
  updated_at: string
  pushed_at: string | null
  size: number
  default_branch: string
  open_issues_count: number
  license: { spdx_id: string } | null
}

export interface GitHubContribution {
  date: string
  count: number
}

export interface GitHubPullRequest {
  id: number
  number: number
  title: string
  state: string
  created_at: string
  merged_at: string | null
  closed_at: string | null
  html_url: string
  user: { login: string }
  repo: { full_name: string }
}

export interface GitHubIssue {
  id: number
  number: number
  title: string
  state: string
  created_at: string
  closed_at: string | null
  html_url: string
  user: { login: string }
  repo: { full_name: string }
}

export interface GitHubLanguage {
  name: string
  size: number
}

export interface GitHubStats {
  user: GitHubUser
  repos: GitHubRepo[]
  contributions: GitHubContribution[]
  pullRequests: GitHubPullRequest[]
  issues: GitHubIssue[]
  languages: GitHubLanguage[]
  totalContributions: number
  activeDays: number
  longestStreak: number
  mostActiveMonth: string
  mostActiveDay: string
  reposCreatedIn2026: number
  totalStars: number
  totalForks: number
  prsOpened: number
  prsMerged: number
  issuesOpened: number
  issuesClosed: number
  topLanguages: GitHubLanguage[]
  technicalDiversity: number
}

export interface Achievement {
  id: string
  name: string
  description: string
  category: string
  icon: string
  criteria: string
  stats: Record<string, number | string>
  unlocked: boolean
}

export interface DeveloperPersonality {
  id: string
  title: string
  description: string
  traits: string[]
  stats: Record<string, number | string>
}

export interface Collectible {
  id: string
  name: string
  category: "animals" | "candy" | "objects"
  description: string
  rarity: "common" | "uncommon" | "rare" | "epic" | "legendary" | "mythical"
  visualAsset: string
  assignmentRules: string[]
  associatedAchievements: string[]
}

export interface AnalysisResult {
  username: string
  stats: GitHubStats
  achievements: Achievement[]
  personality: DeveloperPersonality
  collectible: Collectible
  generatedAt: string
  id: string
}

export interface AnalyticsEvent {
  event: string
  properties?: Record<string, string | number | boolean>
  timestamp: string
  sessionId: string
}
