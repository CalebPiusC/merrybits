import { getAllSharedResults, getRarityStatistics } from "@/lib/shared-results"
import { formatNumber } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const rarityColors: Record<string, string> = {
  common: "bg-gray-600 text-gray-100",
  uncommon: "bg-blue-600 text-blue-100",
  rare: "bg-purple-600 text-purple-100",
  epic: "bg-pink-600 text-pink-100",
  legendary: "bg-orange-600 text-orange-100",
  mythical: "bg-yellow-600 text-yellow-100",
}

export default function AdminPage() {
  const results = getAllSharedResults()
  const stats = getRarityStatistics()

  return (
    <div className="min-h-screen bg-midnight-green text-off-white py-12">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-3xl font-bold mb-2 text-christmas-red">Admin Dashboard</h1>
            <p className="text-gray-400">MerryBits platform overview and statistics</p>
          </div>
          <Button asChild className="bg-christmas-red text-off-white hover:bg-red-700">
            <a href="/" className="text-off-white">← Back to Home</a>
          </Button>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <div className="bg-charcoal p-6 rounded-xl border border-gray-700/50">
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">Total Collectibles</p>
            <p className="text-3xl font-bold text-off-white">{formatNumber(stats.totalCollectibles)}</p>
          </div>
          <div className="bg-charcoal p-6 rounded-xl border border-gray-700/50">
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">Publicly Shared</p>
            <p className="text-3xl font-bold text-off-white">{formatNumber(stats.totalShared)}</p>
          </div>
          <div className="bg-charcoal p-6 rounded-xl border border-gray-700/50">
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">Most Common Personality</p>
            <p className="text-xl font-bold text-off-white truncate">
              {stats.mostCommonPersonality?.title || "—"}
            </p>
          </div>
          <div className="bg-charcoal p-6 rounded-xl border border-gray-700/50">
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">Most Awarded Collectible</p>
            <p className="text-xl font-bold text-off-white truncate">
              {stats.mostAwardedCollectible?.name || "—"}
            </p>
          </div>
        </div>

        {/* Rarity Distribution */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-8 text-off-white">Collectible Rarity Distribution</h2>
          <div className="space-y-4 max-w-xl">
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
                    className="h-full rounded-full"
                    style={{
                      backgroundColor:
                        rarityColors[rarity]?.replace("bg-", "bg-") || "bg-gray-500",
                      width: `${percentage}%`,
                    }}
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {stats.rarityDistribution[rarity]} collectible{stats.rarityDistribution[rarity] !== 1 ? "s" : ""}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Results */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-8 text-off-white">Recent Collectibles</h2>
          {results.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-4xl mb-4">🎁</div>
              <p className="text-gray-400 text-lg">No collectibles generated yet.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {results.slice(0, 20).map((result) => (
                <div key={result.id} className="bg-charcoal p-4 rounded-xl border border-gray-700/50 flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-charcoal border border-evergreen flex items-center justify-center">
                      <span className="text-2xl">{result.collectible.visualAsset}</span>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-off-white">{result.username}</p>
                      <p className="text-xs text-gray-400">{result.collectible.name}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={cn("px-2 py-1 rounded text-xs font-bold", rarityColors[result.collectible.rarity] || rarityColors.common)}>
                      {result.collectible.rarity}
                    </span>
                    <a
                      href={`/wrapped/${result.id}`}
                      className="text-xs text-christmas-red underline hover:text-red-400"
                    >
                      View
                    </a>
                  </div>
                </div>
              ))}
              {results.length > 20 && (
                <div className="text-center text-gray-500 text-sm mt-4">
                  Showing 20 of {results.length} total collectibles
                </div>
              )}
            </div>
          )}
        </div>

        {/* Note about data source */}
        <div className="bg-charcoal/50 p-6 rounded-xl border border-gray-700/50 mt-16">
          <p className="text-xs text-gray-500 mb-2">Note:</p>
          <p className="text-sm text-gray-400">
            This dashboard uses in-memory storage. In production, connect to a PostgreSQL database
            for persistent analytics and admin data.
          </p>
        </div>
      </div>
    </div>
  )
}

function cn(...classes: (string | undefined | null | boolean)[]): string {
  return classes.filter(Boolean).join(" ")
}