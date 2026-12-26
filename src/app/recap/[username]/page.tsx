"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { formatNumber } from "@/lib/utils"
import { AnalysisResult } from "@/types"
import { AchievementEngine } from "@/lib/achievements"
import { PersonalityEngine } from "@/lib/personality"
import { CollectibleEngine } from "@/lib/collectibles"
import { v4 as uuidv4 } from "uuid"
import { ShareableCards } from "@/components/cards/ShareableCards"

async function fetchStatsFromServer(username: string) {
  const res = await fetch(`/api/github?username=${encodeURIComponent(username)}`, {
    cache: "no-store",
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.error || `Failed to fetch stats: ${res.status}`)
  }
  return res.json()
}

export default function RecapPage({ params }: { params: Promise<{ username: string }> }) {
  const router = useRouter()
  const [stats, setStats] = useState<AnalysisResult | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isPublic, setIsPublic] = useState(false)

  useEffect(() => {
    let isMounted = true

    const loadStats = async () => {
      try {
        const { username } = await params
        const githubStats = await fetchStatsFromServer(username)

        const achievements = AchievementEngine.getAchievements(githubStats)
        const personality = PersonalityEngine.getPersonality(githubStats)
        const collectible = CollectibleEngine.getCollectible(githubStats)

        const result: AnalysisResult = {
          username,
          stats: githubStats,
          achievements,
          personality,
          collectible,
          generatedAt: new Date().toISOString(),
          id: uuidv4(),
        }

        if (isMounted) {
          setStats(result)
          setLoading(false)
          // Save result for public sharing (opt-in only)
          fetch("/api/share", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...result, isPublic }),
          }).catch(console.error)
        }
      } catch (err) {
        if (isMounted) {
          setError((err as Error).message)
          setLoading(false)
        }
      }
    }

    loadStats()

    return () => {
      isMounted = false
    }
  }, [router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-midnight-green text-off-white">
        <div className="max-w-md p-6 bg-charcoal rounded-lg text-center shadow-2xl border border-evergreen">
          <div className="animate-spin rounded-full h-8 w-8 border-christmas-red border-t-transparent mx-auto mb-6"></div>
          <p className="text-lg font-medium">Analyzing your GitHub activity...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-midnight-green text-off-white">
        <div className="max-w-md p-6 bg-charcoal rounded-lg text-center shadow-2xl border border-christmas-red">
          <h3 className="text-xl font-bold mb-2 text-christmas-red">Oops! Something went wrong.</h3>
          <p className="mb-6">{error}</p>
          <p className="mt-4">
            <a href="/" className="text-christmas-red underline hover:text-red-400">
              Go back to home
            </a>
          </p>
        </div>
      </div>
    )
  }

  if (!stats) return null

  const statItems = [
    ["Total Contributions", stats.stats.totalContributions],
    ["Active Days", stats.stats.activeDays],
    ["Repositories", stats.stats.repos.length],
    ["Pull Requests", stats.stats.prsOpened + stats.stats.prsMerged],
    ["Issues", stats.stats.issuesOpened + stats.stats.issuesClosed],
    ["Languages", stats.stats.languages.length],
  ]

  return (
    <div className="min-h-screen bg-midnight-green text-off-white py-12">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-4 text-christmas-red">Your Year in Code</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {statItems.map(([label, value]) => (
                <div key={label} className="bg-charcoal p-6 rounded-lg text-center border border-evergreen">
                  <h3 className="text-lg font-semibold mb-2 text-gray-300">{label}</h3>
                  <p className="text-3xl font-bold text-off-white">{formatNumber(typeof value === "number" ? value : 0)}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <p className="text-lg mb-4">Your coding journey throughout 2026</p>
              <div className="relative h-1 mx-auto w-1/2 mt-2">
                <div className="absolute inset-0 bg-christmas-red opacity-25 rounded-full" />
                <div className="relative h-full w-full bg-gray-800 rounded-full" />
              </div>
            </div>
          </div>

          <div className="mt-12">
            <h2 className="text-3xl font-bold mb-4 text-christmas-red">Your Developer Personality</h2>
            <div className="bg-charcoal p-6 rounded-lg border-l-4 border-christmas-red shadow-lg">
              <h3 className="text-xl font-bold mb-2">{stats.stats.user.name || stats.stats.user.login || "Developer"}</h3>
              <p className="text-lg mb-4">{stats.personality.description}</p>

              <div className="mt-6 pt-6 border-t-2 border-christmas-red">
                <h4 className="text-lg font-semibold mb-2">Key Traits:</h4>
                <ul className="list-disc list-inside space-y-1 text-gray-300">
                  {["Consistent", "Dedicated", "Project-focused", "Reliable"].map((trait) => (
                    <li key={trait}>{trait}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="text-lg font-semibold mb-2 text-gray-300">Achievements Unlocked:</h4>
                <div className="flex flex-wrap space-x-2">
                  {stats.achievements.map((achievement) => (
                    <div key={achievement.id} className="bg-gray-700 p-3 rounded-md text-sm text-off-white">
                      <span className="font-medium">{achievement.name}</span>
                      <p className="text-xs text-gray-400">{achievement.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <h4 className="text-lg font-semibold mb-2 text-gray-300">Your Christmas Collectible:</h4>
                <div className="flex items-center space-x-3">
                  <div className="bg-gray-700 p-4 rounded-lg w-20 h-20 flex items-center justify-center border border-evergreen">
                    <span className="text-2xl">{stats.collectible.visualAsset}</span>
                  </div>
                  <div className="flex-1">
                    <h5 className="font-bold text-off-white">{stats.collectible.name}</h5>
                    <p className="text-sm text-gray-300">{stats.collectible.description}</p>
                    <span className="inline-block bg-christmas-red text-off-white px-3 py-1 rounded text-xs font-medium">
                      {stats.collectible.rarity}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Shareable Cards Section */}
          <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center text-off-white">Share Your Results</h2>
            <ShareableCards result={stats} />
          </div>
        </div>
      </div>
    </div>
  )
}