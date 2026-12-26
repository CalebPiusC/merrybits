"use client"

import { cn } from "@/lib/utils"

interface CollectibleArtworkProps {
  rarity: "common" | "uncommon" | "rare" | "epic" | "legendary" | "mythical"
  className?: string
}

const rarityColors: Record<string, string> = {
  common: "text-gray-400 border-gray-600",
  uncommon: "text-blue-400 border-blue-600",
  rare: "text-purple-400 border-purple-600",
  epic: "text-pink-400 border-pink-600",
  legendary: "text-orange-400 border-orange-600",
  mythical: "text-yellow-400 border-yellow-600",
}

export function CollectibleArtwork({ rarity, className }: CollectibleArtworkProps) {
  return (
    <div
      className={cn(
        "relative w-24 h-24 rounded-full bg-charcoal border-4 border-evergreen flex items-center justify-center shadow-2xl overflow-hidden",
        className
      )}
    >
      {/* SVG-based collectible character - premium 3D style */}
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 200 200"
        className="w-full h-full"
      >
        {/* Background glow based on rarity */}
        <defs>
          <radialGradient id="glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={rarity === "mythical" ? "#fbbf24" : rarity === "legendary" ? "#f97316" : rarity === "epic" ? "#ec4899" : rarity === "rare" ? "#a855f7" : rarity === "uncommon" ? "#3b82f6" : "#9ca3af"} stopOpacity="0.4"/>
            <stop offset="100%" stopColor="transparent" stopOpacity="0"/>
          </radialGradient>
          <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" flood-opacity="0.3"/>
          </filter>
        </defs>
        <circle cx="100" cy="100" r="70" fill="url(#glow)" filter="url(#shadow)"/>

        {/* Character body - rounded gift/bauble shape */}
        <path
          d="M 100 30 Q 130 30 150 60 Q 170 90 170 120 Q 170 150 140 170 Q 110 170 80 150 Q 60 120 60 90 Q 60 60 80 30 Q 100 30 100 30"
          fill={rarityColors[rarity] || rarityColors.common}
          stroke="#ffffff"
          strokeWidth="3"
        />

        {/* Highlight for 3D effect */}
        <path
          d="M 100 30 Q 130 30 150 60 Q 170 90 170 120 Q 170 150 140 170 Q 110 170 80 150 Q 60 120 60 90 Q 60 60 80 30 Q 100 30 100 30"
          fill="none"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth="2"
        />

        {/* Face/character details */}
        <circle cx="85" cy="85" r="8" fill="#ffffff" opacity="0.9"/>
        <circle cx="115" cy="85" r="8" fill="#ffffff" opacity="0.9"/>
        <path d="M 85 115 Q 100 130 115 115" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round"/>

        {/* Top ornament loop */}
        <rect x="95" y="10" width="10" height="12" fill={rarityColors[rarity] || rarityColors.common} rx="2"/>
        <circle cx="100" cy="16" r="6" fill="#ffffff" opacity="0.2"/>
      </svg>

      {/* Rarity badge */}
      <div className="absolute bottom-0 left-0 right-0 p-2 bg-black/60 backdrop-blur flex justify-center">
        <span className={cn("px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider", rarityColors[rarity] || rarityColors.common)}>
          {rarity}
        </span>
      </div>
    </div>
  )
}