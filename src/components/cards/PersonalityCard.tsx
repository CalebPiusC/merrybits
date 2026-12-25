"use client"

import { forwardRef, useRef } from "react"
import { Collectible, DeveloperPersonality, GitHubStats } from "@/types"
import { cn } from "@/lib/utils"
import { formatNumber } from "@/lib/utils"

interface PersonalityCardProps {
  username: string
  personality: DeveloperPersonality
  collectible: Collectible
  stats: GitHubStats
  rarityColor: string
}

export const PersonalityCard = forwardRef<HTMLDivElement, PersonalityCardProps>(({ username, personality, collectible, stats, rarityColor }, ref) => {
  const cardRef = useRef<HTMLDivElement>(null)

  const rarityColors: Record<string, string> = {
    common: "text-gray-400 border-gray-600",
    uncommon: "text-blue-400 border-blue-600",
    rare: "text-purple-400 border-purple-600",
    epic: "text-pink-400 border-pink-600",
    legendary: "text-orange-400 border-orange-600",
    mythical: "text-yellow-400 border-yellow-600",
  }

  return (
    <div
      ref={ref}
      className={cn(
        "relative w-full max-w-xs bg-gradient-to-b from-evergreen/30 to-charcoal border-2 rounded-2xl p-6 shadow-2xl text-off-white overflow-hidden",
        "border-" + rarityColor
      )}
    >
      {/* Decorative top element */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-evergreen" />

      {/* Collectible artwork */}
      <div className="flex justify-center mb-6 relative z-10">
        <div className="w-20 h-20 rounded-full bg-charcoal border-4 border-evergreen flex items-center justify-center shadow-2xl">
          <span className="text-4xl">{collectible.visualAsset}</span>
        </div>
      </div>

      {/* Personality title */}
      <h2 className="text-2xl font-bold mb-2 text-center text-off-white">{personality.title}</h2>

      {/* Rarity badge */}
      <div className="flex justify-center mb-6">
        <span className={cn("px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider", rarityColors[collectible.rarity] || rarityColors.common)}>
          {collectible.rarity}
        </span>
      </div>

      {/* Description */}
      <p className="text-center text-gray-300 text-sm mb-6 leading-relaxed italic">
        "{personality.description}"
      </p>

      {/* Username */}
      <p className="text-center text-gray-400 text-sm mb-6 font-medium">
        @{username}
      </p>

      {/* Supporting statistics */}
      <div className="space-y-3 mb-6">
        <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-2">Notable Stats</p>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Total Contributions</span>
            <span className="text-off-white font-medium">{formatNumber(stats.totalContributions)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Active Days</span>
            <span className="text-off-white font-medium">{formatNumber(stats.activeDays)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Languages Used</span>
            <span className="text-off-white font-medium">{formatNumber(stats.topLanguages.length)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Pull Requests</span>
            <span className="text-off-white font-medium">{formatNumber(stats.prsOpened + stats.prsMerged)}</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 p-4 pt-2 border-t border-gray-700/50 bg-charcoal/50 backdrop-blur">
        <p className="text-[10px] text-gray-500 text-center uppercase tracking-wider">
          MerryBits • Christmas 2026 Edition
        </p>
      </div>
    </div>
  )
})

PersonalityCard.displayName = "PersonalityCard"