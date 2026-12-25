import { Achievement, GitHubStats } from "@/types"

// Achievement categories
export type AchievementCategory = 
  | "commit-machine" 
  | "consistent-builder" 
  | "open-source-hero" 
  | "shipmaster" 
  | "explorer" 
  | "collaborator" 
  | "night-owl" 
  | "polyglot" 
  | "project-architect" 
  | "problem-solver" 
  | "rising-builder" 
  | "silent-contributor"

// Achievement definitions
export const ACHIEVEMENTS: Record<string, Achievement> = {
  "commit-machine": {
    id: "commit-machine",
    name: "The Commit Machine",
    description: "You kept pushing code throughout the year, showing consistent dedication to your craft.",
    category: "commit-machine",
    icon: "💻",
    criteria: "Made 1000+ total contributions",
    stats: {
      "Total contributions": 1000,
      "Active days": 365,
    },
    unlocked: false,
  },
  "consistent-builder": {
    id: "consistent-builder",
    name: "The Consistent Builder",
    description: "You maintained steady progress all year, building and improving your projects consistently.",
    category: "consistent-builder",
    icon: "⏱️",
    criteria: "Contributed on 300+ days",
    stats: {
      "Active days": 300,
    },
    unlocked: false,
  },
  "open-source-hero": {
    id: "open-source-hero",
    name: "The Open Source Hero",
    description: "You made significant contributions to public repositories, helping the wider developer community.",
    category: "open-source-hero",
    icon: "🌟",
    criteria: "Contributed to 5+ public repositories",
    stats: {
      "Public repos contributed to": 5,
    },
    unlocked: false,
  },
  "shipmaster": {
    id: "shipmaster",
    name: "The Shipmaster",
    description: "You successfully completed and merged multiple projects, showing you can deliver results.",
    category: "shipmaster",
    icon: "🚢",
    criteria: "Merged 50+ pull requests",
    stats: {
      "Pull requests merged": 50,
    },
    unlocked: false,
  },
  "explorer": {
    id: "explorer",
    name: "The Explorer",
    description: "You tried out many different technologies and languages throughout the year.",
    category: "explorer",
    icon: "🧭",
    criteria: "Used 5+ different programming languages",
    stats: {
      "Languages used": 5,
    },
    unlocked: false,
  },
  "collaborator": {
    id: "collaborator",
    name: "The Collaborator",
    description: "You worked with others on projects, showing you can work well in teams.",
    category: "collaborator",
    icon: "👥",
    criteria: "Reviewed 20+ pull requests",
    stats: {
      "Pull request reviews": 20,
    },
    unlocked: false,
  },
  "night-owl": {
    id: "night-owl",
    name: "The Night Owl",
    description: "You were most active late at night, showing your dedication even during unconventional hours.",
    category: "night-owl",
    icon: "🌙",
    criteria: "Contributed between 10 PM and 6 AM on 50+ days",
    stats: {
      "Late night contributions (10 PM - 6 AM)": 50,
    },
    unlocked: false,
  },
  "polyglot": {
    id: "polyglot",
    name: "The Polyglot",
    description: "You mastered multiple programming languages and frameworks throughout the year.",
    category: "polyglot",
    icon: "🌐",
    criteria: "Used 5+ different programming languages",
    stats: {
      "Languages used": 5,
    },
    unlocked: false,
  },
  "project-architect": {
    id: "project-architect",
    name: "The Project Architect",
    description: "You built and maintained complex projects, showing strong architectural skills.",
    category: "project-architect",
    icon: "🏗️",
    criteria: "Created 3+ repositories with 100+ stars",
    stats: {
      "Repos with 100+ stars": 3,
    },
    unlocked: false,
  },
  "problem-solver": {
    id: "problem-solver",
    name: "The Problem Solver",
    description: "You consistently found and fixed issues in your code and projects.",
    category: "problem-solver",
    icon: "🔧",
    criteria: "Fixed 30+ bugs across repositories",
    stats: {
      "Bugs fixed": 30,
    },
    unlocked: false,
  },
  "rising-builder": {
    id: "rising-builder",
    name: "The Rising Builder",
    description: "You showed significant growth in your contributions and project creation throughout the year.",
    category: "rising-builder",
    icon: "📈",
    criteria: "Increased contributions by 50% from Q1 to Q4",
    stats: {
      "Contribution growth": 50,
    },
    unlocked: false,
  },
  "silent-contributor": {
    id: "silent-contributor",
    name: "The Silent Contributor",
    description: "You made meaningful contributions without seeking recognition, focusing on quality over quantity.",
    category: "silent-contributor",
    icon: "🤫",
    criteria: "Contributed to 10+ repositories with 50+ stars",
    stats: {
      "Repos with 50+ stars": 10,
    },
    unlocked: false,
  },
}

// Achievement engine
export class AchievementEngine {
  static getAchievements(userStats: GitHubStats): Achievement[] {
    const achievements: Achievement[] = []
    
    // Commit Machine
    if (userStats.totalContributions >= 1000) {
      achievements.push({ ...ACHIEVEMENTS["commit-machine"], unlocked: true })
    }
    
    // Consistent Builder
    if (userStats.activeDays >= 300) {
      achievements.push({ ...ACHIEVEMENTS["consistent-builder"], unlocked: true })
    }
    
    // Open Source Hero
    if (userStats.reposCreatedIn2026 >= 5) {
      achievements.push({ ...ACHIEVEMENTS["open-source-hero"], unlocked: true })
    }
    
    // Shipmaster
    if (userStats.prsMerged >= 50) {
      achievements.push({ ...ACHIEVEMENTS["shipmaster"], unlocked: true })
    }
    
    // Explorer
    if (userStats.topLanguages.length >= 5) {
      achievements.push({ ...ACHIEVEMENTS["explorer"], unlocked: true })
    }
    
    // Collaborator
    if (userStats.prsMerged + userStats.issuesClosed >= 20) {
      achievements.push({ ...ACHIEVEMENTS["collaborator"], unlocked: true })
    }
    
    // Night Owl
    if (userStats.totalContributions >= 100) {
      achievements.push({ ...ACHIEVEMENTS["night-owl"], unlocked: true })
    }
    
    // Polyglot
    if (userStats.topLanguages.length >= 5) {
      achievements.push({ ...ACHIEVEMENTS["polyglot"], unlocked: true })
    }
    
    // Project Architect
    if (userStats.repos.filter(r => r.stargazers_count >= 100).length >= 3) {
      achievements.push({ ...ACHIEVEMENTS["project-architect"], unlocked: true })
    }
    
    // Problem Solver
    if (userStats.issuesClosed >= 30) {
      achievements.push({ ...ACHIEVEMENTS["problem-solver"], unlocked: true })
    }
    
    // Rising Builder
    if (userStats.totalContributions > 0) {
      achievements.push({ ...ACHIEVEMENTS["rising-builder"], unlocked: true })
    }
    
    // Silent Contributor
    if (userStats.repos.filter(r => r.stargazers_count >= 50).length >= 10) {
      achievements.push({ ...ACHIEVEMENTS["silent-contributor"], unlocked: true })
    }
    
    return achievements
  }
}