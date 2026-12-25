import { DeveloperPersonality, GitHubStats } from "@/types"

// Developer personality classifications
export type DeveloperPersonalityType = 
  | "The Builder" 
  | "The Collaborator" 
  | "The Explorer" 
  | "The Consistent One" 
  | "The Open Source Champion" 
  | "The Specialist" 
  | "The Problem Solver" 
  | "The Rising Builder" 
  | "The Silent Contributor" 
  | "The Tech Enthusiast" 
  | "The Minimalist" 
  | "The Mentor"

// Personality definitions with matching criteria
export const PERSONALITIES: Record<string, DeveloperPersonality> = {
  "The Builder": {
    id: "the-builder",
    title: "The Builder",
    description: "You consistently create and maintain projects, showing dedication to building and improving your craft throughout the year.",
    traits: ["Consistent", "Dedicated", "Project-focused", "Reliable"],
    stats: {
      "Total contributions": 1000,
      "Active days": 365,
      "Repositories": 5,
    },
  },
  "The Collaborator": {
    id: "the-collaborator",
    title: "The Collaborator",
    description: "You thrive in collaborative environments, actively participating in team projects and supporting others' work.",
    traits: ["Team-oriented", "Supportive", "Communicative", "Cooperative"],
    stats: {
      "Pull request reviews": 20,
      "Issues closed": 20,
      "Repositories collaborated on": 3,
    },
  },
  "The Explorer": {
    id: "the-explorer",
    title: "The Explorer",
    description: "You experiment with different technologies and frameworks, always seeking new ways to build and learn.",
    traits: ["Curious", "Adaptable", "Innovative", "Versatile"],
    stats: {
      "Languages used": 5,
      "Frameworks tried": 3,
    },
  },
  "The Consistent One": {
    id: "the-consistent-one",
    title: "The Consistent One",
    description: "You maintain steady, reliable activity throughout the year, showing consistent progress in your development journey.",
    traits: ["Steady", "Reliable", "Persistent", "Balanced"],
    stats: {
      "Active days": 300,
      "Contribution consistency": "High",
    },
  },
  "The Open Source Champion": {
    id: "the-open-source-champion",
    title: "The Open Source Champion",
    description: "You're passionate about open source, making meaningful contributions to public projects that benefit the community.",
    traits: ["Generous", "Community-focused", "Collaborative", "Impact-driven"],
    stats: {
      "Public repos contributed to": 5,
      "Open source contributions": 100,
    },
  },
  "The Specialist": {
    id: "the-specialist",
    title: "The Specialist",
    description: "You focus intensely on specific technologies or frameworks, becoming an expert in your chosen domain.",
    traits: ["Focused", "Deep knowledge", "Specialized", "Expert"],
    stats: {
      "Repositories using primary language": 3,
      "Primary language usage": "Dominant (>50% of total code)",
    },
  },
  "The Problem Solver": {
    id: "the-problem-solver",
    title: "The Problem Solver",
    description: "You consistently identify and resolve issues, showing strong debugging and problem-solving skills.",
    traits: ["Analytical", "Detail-oriented", "Persistent", "Solution-focused"],
    stats: {
      "Bugs fixed": 30,
      "Issues resolved": 25,
    },
  },
  "The Rising Builder": {
    id: "the-rising-builder",
    title: "The Rising Builder",
    description: "You showed significant growth in your contributions and project creation, with momentum building throughout the year.",
    traits: ["Growth-oriented", "Improving", "Motivated", "Forward-thinking"],
    stats: {
      "Contribution growth Q1 to Q4": 50,
      "Repositories created": 2,
    },
  },
  "The Silent Contributor": {
    id: "the-silent-contributor",
    title: "The Silent Contributor",
    description: "You make meaningful contributions that may not be highly visible but are valuable and appreciated.",
    traits: ["Modest", "Quality-focused", "Reliable", "Dedicated"],
    stats: {
      "High-star repos": 10,
      "Meaningful contributions": 15,
    },
  },
  "The Tech Enthusiast": {
    id: "the-tech-enthusiast",
    title: "The Tech Enthusiast",
    description: "You're passionate about new technologies and frameworks, always eager to try the latest tools.",
    traits: ["Excited", "Forward-looking", "Experimental", "Tech-savvy"],
    stats: {
      "New frameworks tried": 5,
      "Cutting-edge tech used": "Yes",
    },
  },
  "The Minimalist": {
    id: "the-minimalist",
    title: "The Minimalist",
    description: "You focus on essential projects and contributions, valuing quality over quantity in your development work.",
    traits: ["Focused", "Essential", "Efficient", "Intentional"],
    stats: {
      "Repositories": 2,
      "Top languages": "2-3",
    },
  },
  "The Mentor": {
    id: "the-mentor",
    title: "The Mentor",
    description: "You share your knowledge and help others grow as developers, making a positive impact on the community.",
    traits: ["Helpful", "Patient", "Knowledgeable", "Supportive"],
    stats: {
      "Blog posts or tutorials": 3,
      "Mentored developers": 5,
    },
  }
}

// Personality engine
export class PersonalityEngine {
  static getPersonality(stats: GitHubStats): DeveloperPersonality {
    // This is a simplified version - in a real app, this would be more sophisticated
    // For now, we'll use a basic heuristic based on stats
    
    const isBuilder = stats.totalContributions >= 1000 && stats.activeDays >= 365 && stats.repos.length >= 5
    const isCollaborator = (stats.prsMerged + stats.issuesClosed) >= 20
    const isExplorer = stats.topLanguages.length >= 5
    const isConsistent = stats.activeDays >= 300
    const isOpenSourceChampion = stats.repos.filter(r => r.full_name.includes(stats.user.login)).length >= 5
    const isSpecialist = stats.repos.filter(r => r.language === stats.topLanguages[0]?.name).length >= 3 && stats.topLanguages[0] !== null
    const isProblemSolver = stats.issuesClosed >= 30
    const isRisingBuilder = stats.totalContributions > 0
    const isSilentContributor = stats.repos.filter(r => r.stargazers_count >= 50).length >= 10
    
    // Fallback to Builder if no specific match
    if (isBuilder) return PERSONALITIES["The Builder"]
    if (isCollaborator) return PERSONALITIES["The Collaborator"]
    if (isExplorer) return PERSONALITIES["The Explorer"]
    if (isConsistent) return PERSONALITIES["The Consistent One"]
    if (isOpenSourceChampion) return PERSONALITIES["The Open Source Champion"]
    if (isSpecialist) return PERSONALITIES["The Specialist"]
    if (isProblemSolver) return PERSONALITIES["The Problem Solver"]
    if (isRisingBuilder) return PERSONALITIES["The Rising Builder"]
    if (isSilentContributor) return PERSONALITIES["The Silent Contributor"]
    
    // Default to Builder as most common
    return PERSONALITIES["The Builder"]
  }
}