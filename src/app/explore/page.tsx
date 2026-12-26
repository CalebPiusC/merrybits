"use client"

import { getPublicResults, getRarityStatistics } from "@/lib/shared-results"
import { formatNumber } from "@/lib/utils"
import { CollectibleCard } from "@/components/cards/CollectibleCard"
import { PersonalityCard } from "@/components/cards/PersonalityCard"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useRouter } from "next/navigation"

const rarityColors: Record<string, string> = {
  common: "border-gray-600 text-gray-400",
  uncommon: "border-blue-600 text-blue-400",
  rare: "border-purple-600 text-purple-400",
  epic: "border-pink-600 text-pink-400",
  legendary: "border-orange-600 text-orange-400",
  mythical: "border-yellow-600 text-yellow-400",
}

export default function ExplorePage() {
  const router = useRouter()
  const publicResults = getPublicResults()
  const stats = getRarityStatistics()

  return (
    <div className="min-h-screen bg-midnight-green text-off-white py-12">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4 text-christmas-red">
            See what developers unwrapped this Christmas.
          </h1>
          <p className="text-lg text-gray-400">
            Publicly shared MerryBits collectibles from the community.
          </p>
        </div>

        {/* Rarity Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          <div className="bg-charcoal p-6 rounded-xl border border-gray-700/50">
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">Total Generated</p>
            <p className="text-3xl font-bold text-off-white">{formatNumber(stats.totalCollectibles)}</p>
          </div>
          <div className="bg-charcoal p-6 rounded-xl border border-gray-700/50">
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">Publicly Shared</p>
            <p className="text-3xl font-bold text-off-white">{formatNumber(stats.totalShared)}</p>
          </div>
          <div className="bg-charcoal p-6 rounded-xl border border-gray-700/50">
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">Most Common Personality</p>
            <p className="text-xl font-bold text-off-white">
              {stats.mostCommonPersonality?.title || "—"}
            </p>
          </div>
        </div>

        {/* Rarity Distribution */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-8 text-off-white">Collectible Rarity Distribution</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
            {Object.entries(stats.rarityPercentages).map(([rarity, percentage]) => (
              <div key={rarity} className="bg-charcoal p-4 rounded-xl border border-gray-700/50">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-300 capitalize">{rarity}</span>
                  <span className={cn("text-xs font-bold", rarityColors[rarity] || rarityColors.common)}>
                    {percentage}%
                  </span>
                </div>
                <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full"
                    style={{
                      backgroundColor:
                        rarityColors[rarity]?.replace("border-", "bg-") || "bg-gray-500",
                      width: `${percentage}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Public Gallery */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-8 text-off-white flex items-center justify-between">
            <span>Community Collectibles</span>
            {publicResults.length === 0 && (
              <span className="text-sm text-gray-500">No public results yet</span>
            )}
          </h2>

          {publicResults.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-4xl mb-4">🎁</div>
              <p className="text-gray-400 text-lg">No developers have shared their results publicly yet.</p>
              <p className="text-sm text-gray-500 mt-2">
                Be the first to share your MerryBits collectible!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {publicResults.map((result) => (
                <div key={result.id} className="group relative">
                  <CollectibleCard
                    username={result.username}
                    personality={result.personality}
                    collectible={result.collectible}
                    rarityColor={rarityColors[result.collectible.rarity] || rarityColors.common}
                  />
                  <a
                    href={`/wrapped/${result.id}`}
                    className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-2xl"
                  >
                    <Button variant="ghost" className="w-full">
                      View Result
                    </Button>
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* CTA */}
        <div className="text-center pt-12 border-t border-gray-700/50">
          <h3 className="text-xl font-bold mb-4 text-off-white">Want to see your own collectible?</h3>
          <Button
            onClick={() => router.push("/")}
            className="w-auto bg-christmas-red text-off-white hover:bg-red-700 px-8 py-3"
          >
            Unwrap My Year 🎁
          </Button>
        </div>
      </div>
    </div>
  )
}