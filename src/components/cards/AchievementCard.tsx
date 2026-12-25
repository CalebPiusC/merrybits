"use client"

import { forwardRef, useRef } from "react"
import { Achievement, GitHubStats } from "@/types"
import { cn } from "@/lib/utils"
import { formatNumber } from "@/lib/utils"

interface AchievementCardProps {
  username: string
  stats: GitHubStats
  achievements: Achievement[]
}

export const AchievementCard = forwardRef<HTMLDivElement, AchievementCardProps>(({ username, stats, achievements }, ref) => {
  const cardRef = useRef<HTMLDivElement>(null)

  const topAchievements = achievements.filter((a) => a.unlocked).slice(0, 3)

  return (
    <div
      ref={ref}
      className="relative w-full max-w-xs bg-gradient-to-b from-christmas-red/20 to-charcoal border-2 border-christmas-red/50 rounded-2xl p-6 shadow-2xl text-off-white overflow-hidden"
    >
      {/* Decorative top element */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gold" />

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-off-white">Yearly Achievements</h2>
          <p className="text-xs text-gray-400 uppercase tracking-wider">2026 GitHub Recap</p>
        </div>
        <div className="w-8 h-8 bg-christmas-red rounded-full flex items-center justify-center text-[10px] font-bold">
          🎁
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-charcoal/50 p-3 rounded-xl border border-gray-700/50">
          <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">Total Contributions</p>
          <p className="text-xl font-bold text-off-white">{formatNumber(stats.totalContributions)}</p>
        </div>
        <div className="bg-charcoal/50 p-3 rounded-xl border border-gray-700/50">
          <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">Active Days</p>
          <p className="text-xl font-bold text-off-white">{formatNumber(stats.activeDays)}</p>
        </div>
        <div className="bg-charcoal/50 p-3 rounded-xl border border-gray-700/50">
          <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">Repositories</p>
          <p className="text-xl font-bold text-off-white">{formatNumber(stats.repos.length)}</p>
        </div>
        <div className="bg-charcoal/50 p-3 rounded-xl border border-gray-700/50">
          <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">Pull Requests</p>
          <p className="text-xl font-bold text-off-white">{formatNumber(stats.prsOpened + stats.prsMerged)}</p>
        </div>
      </div>

      {/* Top language */}
      {stats.topLanguages.length > 0 && (
        <div className="mb-6">
          <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">Favorite Language</p>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-christmas-red" />
            <p className="text-sm font-semibold text-off-white">{stats.topLanguages[0].name}</p>
          </div>
        </div>
      )}

      {/* Achievements */}
      <div className="space-y-3">
        <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-3">Achievements Unlocked</p>
        {topAchievements.length > 0 ? (
          topAchievements.map((achievement) => (
            <div key={achievement.id} className="flex items-center space-x-3 p-2 bg-charcoal/30 rounded-lg border border-gray-700/50">
              <span className="text-xl">{achievement.icon}</span>
              <div>
                <p className="text-sm font-semibold text-off-white">{achievement.name}</p>
                <p className="text-[10px] text-gray-400">{achievement.description}</p>
              </div>
            </div>
          ))
        ) : (
          <p className="text-sm text-gray-400 text-center">No achievements unlocked yet.</p>
        )}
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

AchievementCard.displayName = "AchievementCard"