import { Collectible, GitHubStats } from "@/types"

// Collectible definitions
export const COLLECTIBLES: Record<string, Collectible> = {
  "reindeer": {
    id: "reindeer",
    name: "Midnight Reindeer",
    category: "animals",
    description: "You kept showing up, building consistently even when the journey got difficult.",
    rarity: "rare",
    visualAsset: "🦌",
    assignmentRules: ["Active days >= 200", "Total contributions >= 500"],
    associatedAchievements: ["consistent-builder", "commit-machine"],
  },
  "polar-bear": {
    id: "polar-bear",
    name: "Arctic Polar Bear",
    category: "animals",
    description: "You tackled challenging problems with strength and determination.",
    rarity: "epic",
    visualAsset: "🐻‍❄️",
    assignmentRules: ["Issues closed >= 30", "Pull requests merged >= 20"],
    associatedAchievements: ["problem-solver", "shipmaster"],
  },
  "penguin": {
    id: "penguin",
    name: "Frostbyte Penguin",
    category: "animals",
    description: "You explored different technologies and found your own way to build.",
    rarity: "uncommon",
    visualAsset: "🐧",
    assignmentRules: ["Languages used >= 3"],
    associatedAchievements: ["explorer", "polyglot"],
  },
  "arctic-fox": {
    id: "arctic-fox",
    name: "Silver Arctic Fox",
    category: "animals",
    description: "You adapted quickly and found creative solutions to complex problems.",
    rarity: "rare",
    visualAsset: "🦊",
    assignmentRules: ["Languages used >= 5", "Repositories created >= 3"],
    associatedAchievements: ["explorer", "project-architect"],
  },
  "snow-owl": {
    id: "snow-owl",
    name: "Wise Snow Owl",
    category: "animals",
    description: "You observed, learned, and contributed thoughtfully to the community.",
    rarity: "legendary",
    visualAsset: "🦉",
    assignmentRules: ["Pull request reviews >= 20", "Issues closed >= 20"],
    associatedAchievements: ["collaborator", "silent-contributor"],
  },
  "christmas-squirrel": {
    id: "christmas-squirrel",
    name: "Golden Christmas Squirrel",
    category: "animals",
    description: "You gathered and shared knowledge generously throughout the year.",
    rarity: "epic",
    visualAsset: "🐿️",
    assignmentRules: ["Total stars >= 500", "Repositories >= 5"],
    associatedAchievements: ["project-architect", "open-source-hero"],
  },
  "candy-cane": {
    id: "candy-cane",
    name: "Sweet Candy Cane",
    category: "candy",
    description: "You brought sweetness and joy to every project you touched.",
    rarity: "common",
    visualAsset: "🍬",
    assignmentRules: ["Total contributions >= 100"],
    associatedAchievements: ["rising-builder"],
  },
  "gingerbread": {
    id: "gingerbread",
    name: "Gingerbread Coder",
    category: "candy",
    description: "You baked something special and shared it with everyone.",
    rarity: "uncommon",
    visualAsset: "🍪",
    assignmentRules: ["Repositories created >= 3", "Total stars >= 100"],
    associatedAchievements: ["project-architect"],
  },
  "peppermint": {
    id: "peppermint",
    name: "Cool Peppermint",
    category: "candy",
    description: "You kept your cool under pressure and delivered great code.",
    rarity: "rare",
    visualAsset: "🍬",
    assignmentRules: ["Pull requests merged >= 50", "Issues closed >= 30"],
    associatedAchievements: ["shipmaster", "problem-solver"],
  },
  "chocolate-truffle": {
    id: "chocolate-truffle",
    name: "Rich Chocolate Truffle",
    category: "candy",
    description: "You crafted something truly special and valuable.",
    rarity: "legendary",
    visualAsset: "🍫",
    assignmentRules: ["Total stars >= 1000", "Repositories >= 10"],
    associatedAchievements: ["project-architect", "silent-contributor"],
  },
  "golden-star": {
    id: "golden-star",
    name: "Golden Star",
    category: "objects",
    description: "You shone brightly and inspired others with your work.",
    rarity: "epic",
    visualAsset: "⭐",
    assignmentRules: ["Total stars >= 2000"],
    associatedAchievements: ["silent-contributor"],
  },
  "christmas-bell": {
    id: "christmas-bell",
    name: "Christmas Bell",
    category: "objects",
    description: "You rang out your achievements for all to hear.",
    rarity: "rare",
    visualAsset: "🔔",
    assignmentRules: ["Pull requests opened >= 50"],
    associatedAchievements: ["shipmaster"],
  },
  "snow-globe": {
    id: "snow-globe",
    name: "Magical Snow Globe",
    category: "objects",
    description: "You created a complete world of your own, full of wonder.",
    rarity: "legendary",
    visualAsset: "❄️",
    assignmentRules: ["Repositories created >= 10", "Languages used >= 5"],
    associatedAchievements: ["explorer", "project-architect"],
  },
  "golden-gift-box": {
    id: "golden-gift-box",
    name: "Golden Gift Box",
    category: "objects",
    description: "You gave generously to the developer community.",
    rarity: "mythical",
    visualAsset: "🎁",
    assignmentRules: ["Pull request reviews >= 50", "Issues closed >= 50"],
    associatedAchievements: ["collaborator", "silent-contributor"],
  },
}

// Collectible engine
export class CollectibleEngine {
  static getCollectible(stats: GitHubStats): Collectible {
    // Determine collectible based on stats
    const totalStars = stats.totalStars
    const reposCount = stats.repos.length
    const languagesCount = stats.topLanguages.length
    const prsMerged = stats.prsMerged
    const issuesClosed = stats.issuesClosed
    const activeDays = stats.activeDays
    const totalContributions = stats.totalContributions
    
    // Mythical: Golden Gift Box
    if (prsMerged >= 50 && issuesClosed >= 50 && totalStars >= 1000) {
      return COLLECTIBLES["golden-gift-box"]
    }
    
    // Legendary: Chocolate Truffle or Snow Globe
    if (totalStars >= 1000 && reposCount >= 10) {
      return COLLECTIBLES["chocolate-truffle"]
    }
    if (reposCount >= 10 && languagesCount >= 5) {
      return COLLECTIBLES["snow-globe"]
    }
    
    // Epic: Arctic Fox or Candy Cane Truffle
    if (languagesCount >= 5 && reposCount >= 3 && totalStars >= 500) {
      return COLLECTIBLES["arctic-fox"]
    }
    if (totalStars >= 500 && reposCount >= 5) {
      return COLLECTIBLES["christmas-squirrel"]
    }
    
    // Rare: Polar Bear or Reindeer
    if (issuesClosed >= 30 && prsMerged >= 20) {
      return COLLECTIBLES["polar-bear"]
    }
    if (activeDays >= 200 && totalContributions >= 500) {
      return COLLECTIBLES["reindeer"]
    }
    
    // Uncommon: Penguin or Gingerbread
    if (languagesCount >= 3) {
      return COLLECTIBLES["penguin"]
    }
    if (reposCount >= 3 && totalStars >= 100) {
      return COLLECTIBLES["gingerbread"]
    }
    
    // Common: Candy Cane
    return COLLECTIBLES["candy-cane"]
  }
}