"use client"

import { forwardRef, useRef } from "react"
import { Collectible, DeveloperPersonality } from "@/types"
import { cn } from "@/lib/utils"

interface CollectibleCardProps {
  username: string
  personality: DeveloperPersonality
  collectible: Collectible
  rarityColor: string
}

export const CollectibleCard = forwardRef<HTMLDivElement, CollectibleCardProps>(({ username, personality, collectible, rarityColor }, ref) => {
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
        "relative w-full max-w-xs bg-gradient-to-b from-midnight-green/90 to-charcoal border-2 rounded-2xl p-6 shadow-2xl text-off-white overflow-hidden",
        "border-" + rarityColor
      )}
    >
      {/* Decorative top element */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-christmas-red" />

      {/* Collectible artwork */}
      <div className="flex justify-center mb-6 relative z-10">
        <div className="w-24 h-24 rounded-full bg-charcoal border-4 border-evergreen flex items-center justify-center shadow-2xl mb-4">
          <span className="text-5xl">{collectible.visualAsset}</span>
        </div>
      </div>

      {/* Collectible name */}
      <h2 className="text-2xl font-bold mb-2 text-center text-off-white">{collectible.name}</h2>

      {/* Rarity badge */}
      <div className="flex justify-center mb-6">
        <span className={cn("px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider", rarityColors[collectible.rarity] || rarityColors.common)}>
          {collectible.rarity}
        </span>
      </div>

      {/* Username */}
      <p className="text-center text-gray-300 text-sm mb-6 font-medium">
        @{username}
      </p>

      {/* Description */}
      <p className="text-center text-gray-400 text-sm mb-6 leading-relaxed">
        {collectible.description}
      </p>

      {/* Personality */}
      <div className="pt-4 border-t border-gray-700">
        <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Developer Personality</p>
        <p className="text-sm font-semibold text-off-white">{personality.title}</p>
        <p className="text-xs text-gray-400 mt-1">{personality.description}</p>
      </div>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 p-4 pt-2 border-t border-gray-700 bg-charcoal/50 backdrop-blur">
        <p className="text-[10px] text-gray-500 text-center uppercase tracking-wider">
          MerryBits • Christmas 2026 Edition
        </p>
      </div>
    </div>
  )
})

CollectibleCard.displayName = "CollectibleCard"