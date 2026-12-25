"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { fetchGitHubStats } from "@/lib/github"
import { formatNumber } from "@/lib/utils"
import { cn } from "@/lib/utils"
import { AnalysisResult } from "@/types"
import { AchievementEngine } from "@/lib/achievements"
import { PersonalityEngine } from "@/lib/personality"
import { CollectibleEngine } from "@/lib/collectibles"

export default function RecapPage({ params }: { params: { username: string } }) {
  const router = useRouter()
  const [stats, setStats] = useState<AnalysisResult | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let isMounted = true
    
    const loadStats = async () => {
      try {
        const result = await fetchGitHubStats(params.username)
        
        // Calculate achievements
        const achievements = AchievementEngine.getAchievements(result.stats)
        
        // Calculate personality
        const personality = PersonalityEngine.getPersonality(result.stats)
        
        // Calculate collectible
        const collectible = CollectibleEngine.getCollectible(result.stats)
        
        if (isMounted) {
          setStats({
            ...result,
            achievements,
            personality,
            collectible,
          })
          setLoading(false)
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
  }, [router, params.username])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="max-w-md p-6 bg-gray-800 rounded-lg text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-red-500 border-t-transparent mx-auto mb-6"></div>
          <p>Analyzing your GitHub activity...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="max-w-md p-6 bg-gray-800 rounded-lg text-center text-red-400">
          <h3 className="text-xl font-bold mb-2">Oops! Something went wrong.</h3>
          <p>{error}</p>
          <p className="mt-4">
            <a 
              href="/"
              className="text-red-300 underline hover:text-red-400"
            >
              Go back to home
            </a>
          </p>
        </div>
      </div>
    )
  }

  if (!stats) return null

  return (
    <div className="min-h-screen bg-gray-900 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-red-500">Your Year in Code</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                ["Total Contributions", stats.stats.totalContributions],
                ["Active Days", stats.stats.activeDays],
                ["Repositories", stats.stats.repos.length],
                ["Pull Requests", stats.stats.prsOpened + stats.stats.prsMerged],
                ["Issues", stats.stats.issuesOpened + stats.stats.issuesClosed],
                ["Languages", stats.stats.languages.length],
              ].map(([label, value]) => (
                <div key={label} className="bg-gray-800 p-6 rounded-lg text-center">
                  <h3 className="text-lg font-semibold mb-2">{label}</h3>
                  <p className="text-2xl font-bold">{formatNumber(typeof value === 'number' ? value : 0)}</p>
                </div>
              }))
            </div>
            
            <div className="mt-12 text-center">
              <p className="text-lg mb-4">Your coding journey throughout 2026</p>
              <div className="relative h-1 mx-auto w-1/2 mt-2">
                <div className="absolute inset-0 bg-red-500 opacity-25 rounded-full" />
                <div className="relative h-full w-full bg-gray-800 rounded-full" />
              </div>
            </div>
          </div>

          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-4 text-red-500">Your Developer Personality</h2>
            <div className="bg-gray-800 p-6 rounded-lg border-l-4 border-red-500">
              <h3 className="text-xl font-bold mb-2">{stats.stats.user.name || stats.stats.login || "Developer"}</h3>
              <p className="text-lg mb-4">{stats.personality.description}</p>
              
              <div className="mt-6 pt-6 border-t-2 border-red-500">
                <h4 className="text-lg font-semibold mb-2">Key Traits:</h4>
                <ul className="list-disc list-inside space-y-1">
                  {["Consistent", "Dedicated", "Project-focused", "Reliable"].map(trait => (
                    <li key={trait}>{trait}</li>
                  ))}
                </ul>
              </div>
              
              <div className="mt-6">
                <h4 className="text-lg font-semibold mb-2">Achievements Unlocked:</h4>
                <div className="flex flex-wrap space-x-2">
                  {stats.achievements.map(achievement => (
                    <div key={achievement.id} className="bg-gray-700 p-3 rounded-md text-sm">
                      <span className="font-medium">{achievement.name}</span>
                      <p className="text-xs">{achievement.description}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="mt-6">
                <h4 className="text-lg font-semibold mb-2">Your Christmas Collectible:</h4>
                <div className="flex items-center space-x-3">
                  <div className="bg-gray-700 p-4 rounded-lg w-20 h-20 flex items-center justify-center">
                    <span className="text-2xl">{stats.collectible.visualAsset}</span>
                  </div>
                  <div className="flex-1">
                    <h5 className="font-bold">{stats.collectible.name}</h5>
                    <p className="text-sm text-gray-300">{stats.collectible.description}</p>
                    <span className="inline-block bg-red-600 text-white px-3 py-1 rounded">{stats.collectible.rarity}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}