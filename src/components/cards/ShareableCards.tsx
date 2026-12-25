"use client"

import { useCallback, useRef, useState } from "react"
import { toPng } from "html-to-image"
import { AnalysisResult } from "@/types"
import { CollectibleCard } from "./CollectibleCard"
import { AchievementCard } from "./AchievementCard"
import { PersonalityCard } from "./PersonalityCard"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Download, Share2, Mail, MessageCircle } from "lucide-react"

const rarityColors: Record<string, string> = {
  common: "gray-400",
  uncommon: "blue-400",
  rare: "purple-400",
  epic: "pink-400",
  legendary: "orange-400",
  mythical: "yellow-400",
}

interface ShareableCardsProps {
  result: AnalysisResult
}

export function ShareableCards({ result }: ShareableCardsProps) {
  const [activeCard, setActiveCard] = useState<"collectible" | "achievement" | "personality">("collectible")
  const [isDownloading, setIsDownloading] = useState(false)
  const cardRefs = {
    collectible: useRef<HTMLDivElement>(null),
    achievement: useRef<HTMLDivElement>(null),
    personality: useRef<HTMLDivElement>(null),
  }

  const rarityColor = rarityColors[result.collectible.rarity] || "gray-400"

  const downloadCard = useCallback(async (type: "collectible" | "achievement" | "personality") => {
    const ref = cardRefs[type]
    if (!ref.current) return

    setIsDownloading(true)
    try {
      const dataUrl = await toPng(ref.current, {
        quality: 1,
        cacheBust: true,
        pixelRatio: 2,
      })
      const link = document.createElement("a")
      link.download = `merrybits-${type}-${result.username}-${result.id.slice(0, 8)}.png`
      link.href = dataUrl
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } catch (err) {
      console.error("Failed to download card:", err)
    } finally {
      setIsDownloading(false)
    }
  }, [result.username, result.id])

  const shareCard = useCallback(async (platform: "x" | "linkedin" | "copy") => {
    const url = `https://merrybits.dev/wrapped/${result.id}`
    const text = `I just unwrapped my MerryBits for Christmas 2026! Check out my developer collectible: ${result.collectible.name} (${result.collectible.rarity})`

    if (platform === "copy") {
      await navigator.clipboard.writeText(url)
      return
    }

    if (platform === "x") {
      window.open(`https://x.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, "_blank")
      return
    }

    if (platform === "linkedin") {
      window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, "_blank")
      return
    }
  }, [result.id, result.username, result.collectible.name, result.collectible.rarity])

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      {/* Card type selector */}
      <div className="flex justify-center mb-6">
        <div className="inline-flex p-1 bg-charcoal rounded-2xl border border-gray-700 shadow-2xl">
          {[
            { id: "collectible" as const, label: "Collectible", icon: "🎁" },
            { id: "achievement" as const, label: "Achievement", icon: "🏆" },
            { id: "personality" as const, label: "Personality", icon: "✨" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveCard(item.id)}
              className={cn(
                "flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors",
                activeCard === item.id
                  ? "bg-christmas-red text-off-white shadow-lg"
                  : "text-gray-400 hover:text-off-white hover:bg-gray-700"
              )}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Active card */}
      <div className="flex justify-center">
        {activeCard === "collectible" && (
          <CollectibleCard
            ref={cardRefs.collectible}
            username={result.username}
            personality={result.personality}
            collectible={result.collectible}
            rarityColor={rarityColor}
          />
        )}
        {activeCard === "achievement" && (
          <AchievementCard
            ref={cardRefs.achievement}
            username={result.username}
            stats={result.stats}
            achievements={result.achievements}
          />
        )}
        {activeCard === "personality" && (
          <PersonalityCard
            ref={cardRefs.personality}
            username={result.username}
            personality={result.personality}
            collectible={result.collectible}
            stats={result.stats}
            rarityColor={rarityColor}
          />
        )}
      </div>

      {/* Action buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Button
          onClick={() => downloadCard(activeCard)}
          disabled={isDownloading}
          className="w-full bg-christmas-red text-off-white hover:bg-red-700"
        >
          {isDownloading ? "Downloading..." : "Download PNG"}
        </Button>
        <Button
          variant="outline"
          onClick={() => shareCard("copy")}
          className="w-full"
        >
          <Share2 className="w-4 h-4 mr-2" /> Copy Link
        </Button>
        <Button
          variant="ghost"
          onClick={() => shareCard("x")}
          className="w-full"
        >
          <MessageCircle className="w-4 h-4 mr-2" /> Share on X
        </Button>
        <Button
          variant="ghost"
          onClick={() => shareCard("linkedin")}
          className="w-full"
        >
          <Mail className="w-4 h-4 mr-2" /> Share on LinkedIn
        </Button>
      </div>
    </div>
  )
}