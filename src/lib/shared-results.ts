import { AnalysisResult } from "@/types"

// In-memory store for shared results
// In production, this would be a database (PostgreSQL, etc.)
const sharedResults = new Map<string, AnalysisResult & { isPublic: boolean }>()

export function saveSharedResult(result: AnalysisResult, isPublic = false): void {
  sharedResults.set(result.id, { ...result, isPublic })
}

export function getSharedResult(id: string): AnalysisResult | undefined {
  const entry = sharedResults.get(id)
  if (!entry) return undefined
  const { isPublic, ...rest } = entry
  return rest
}

export function getAllSharedResults(): AnalysisResult[] {
  return Array.from(sharedResults.values()).map(({ isPublic, ...rest }) => rest)
}

export function getPublicResults(): AnalysisResult[] {
  return Array.from(sharedResults.values())
    .filter((entry) => entry.isPublic)
    .map(({ isPublic, ...rest }) => rest)
}

export function getRarityStatistics() {
  const results = getAllSharedResults()
  const total = results.length

  if (total === 0) {
    return {
      totalCollectibles: 0,
      totalShared: 0,
      rarityDistribution: {} as Record<string, number>,
      mostAwardedCollectible: null,
      rarestCollectible: null,
      mostCommonPersonality: null,
      rarityPercentages: {} as Record<string, number>,
    }
  }

  // Count rarity distribution
  const rarityCounts: Record<string, number> = {}
  const collectibleCounts: Record<string, number> = {}
  const personalityCounts: Record<string, number> = {}

  results.forEach((r) => {
    rarityCounts[r.collectible.rarity] = (rarityCounts[r.collectible.rarity] ?? 0) + 1
    collectibleCounts[r.collectible.name] = (collectibleCounts[r.collectible.name] ?? 0) + 1
    personalityCounts[r.personality.title] = (personalityCounts[r.personality.title] ?? 0) + 1
  })

  const rarityDistribution = rarityCounts
  const rarityPercentages: Record<string, number> = {}
  Object.entries(rarityCounts).forEach(([rarity, count]) => {
    rarityPercentages[rarity] = Math.round((count / total) * 100)
  })

  const mostAwardedCollectible = Object.entries(collectibleCounts)
    .sort((a, b) => b[1] - a[1])[0]

  const rarestCollectible = Object.entries(collectibleCounts)
    .sort((a, b) => a[1] - b[1])[0]

  const mostCommonPersonality = Object.entries(personalityCounts)
    .sort((a, b) => b[1] - a[1])[0]

  return {
    totalCollectibles: total,
    totalShared: total,
    rarityDistribution,
    mostAwardedCollectible: mostAwardedCollectible ? { name: mostAwardedCollectible[0], count: mostAwardedCollectible[1] } : null,
    rarestCollectible: rarestCollectible ? { name: rarestCollectible[0], count: rarestCollectible[1] } : null,
    mostCommonPersonality: mostCommonPersonality ? { title: mostCommonPersonality[0], count: mostCommonPersonality[1] } : null,
    rarityPercentages,
  }
}