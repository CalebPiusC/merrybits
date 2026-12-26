"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CollectibleArtwork } from "@/components/cards/CollectibleArtwork"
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

export default function LandingPage() {
  const [username, setUsername] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    if (!username.trim()) {
      setError("Please enter a GitHub username")
      setLoading(false)
      return
    }

    try {
      await fetchStatsFromServer(username)
      router.push(`/recap/${username}`)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-gradient-to-b from-midnight-green to-deep-evergreen min-h-screen relative">
      {/* Background decorative layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-deep-evergreen to-deep-black opacity-50" />
      <div className="absolute inset-0 bg-gradient-to-b from-midnight-green to-deep-black opacity-60" />
      
      {/* Decorative border elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-1 bg-christmas-red opacity-30" />
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-christmas-red opacity-30" />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 py-12">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="flex justify-center mb-6">
            <span className="text-gold text-xl font-bold tracking-wide uppercase">
              MerryBits 2026
            </span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-christmas-red text-gradient-gold tracking-tight">
            Your year deserves a little unwrapping.
          </h1>
          <p className="text-2xl md:text-3xl text-white text-center mb-8">
            Celebrate your GitHub achievements with a personalized Christmas collectible.
          </p>
          <p className="text-gray-400 text-center md:max-w-2xl mx-auto mb-12">
            Your year in code, wrapped in a little Christmas magic.
          </p>
          
          {/* Username input form */}
          <form onSubmit={handleSubmit} className="max-w-lg mx-auto space-y-6">
            <div className="text-left">
              <Label htmlFor="username" className="text-gold text-sm font-medium mb-1">
                GitHub username
              </Label>
              <Input
                id="username"
                name="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your GitHub username"
                className="w-full py-4 px-5 rounded-lg bg-charcoal text-off-white text-sm focus:ring-christmas-red focus:border-christmas-red"
                required
              />
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className="w-full py-5 px-8 rounded-md font-bold text-xl text-gradient-gold transition-all duration-300"
            >
              {loading ? "Loading..." : "Unwrap My Year 🎁"}
            </button>
          </form>
          
          {error && <p className="text-red-600 text-sm mt-4">{error}</p>}
        </div>

        {/* Collectible card showcase */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-16 px-4">
          {[
            { name: "Reindeer", type: "collectible" },
            { name: "Shipmaster", type: "achievement" },
            { name: "Explorer", type: "personality" }
          ].map((item) => (
            <div key={item.name} className="bg-christmas-red/10 p-6 rounded-xl border border-christmas-red/50 hover:border-christmas-red transition-all">
              <h3 className="text-lg font-bold text-christmas-red mb-3">{item.name}</h3>
              <CollectibleArtwork rarity="rare" className="w-24 h-24 mb-4" />
              <div className="text-center text-gray-300 text-sm">
                {item.type} • Christmas 2026 Edition
              </div>
            </div>
          ))}
        </div>

        {/* How it works */}
        <div className="max-w-4xl mx-auto mb-16 px-4 text-center">
          <h2 className="text-2xl font-bold text-christmas-red mb-8">How it works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { num: "01", title: "Enter your username", desc: "Type in your GitHub username to get started" },
              { num: "02", title: "Get your collectible", desc: "We analyze your year and assign you a unique collectible" },
              { num: "03", title: "Share your results", desc: "Download cards or share on social media" }
            ].map((step) => (
              <div key={step.num} className="bg-christmas-red/10 p-6 rounded-xl border border-christmas-red/50">
                <div className="text-gold text-xl font-bold mb-4">{step.num}</div>
                <h3 className="text-lg font-bold text-christmas-red mb-2">{step.title}</h3>
                <p className="text-gray-400 text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <div className="max-w-2xl mx-auto mb-16 px-4 text-center">
          <h2 className="text-2xl font-bold text-christmas-red mb-4">Ready to unwrap your year?</h2>
          <div className="flex justify-center">
            <button
              type="submit"
              className="w-full py-5 px-8 rounded-md font-bold text-xl text-gradient-gold"
            >
              {loading ? "Loading..." : "Unwrap My Year 🎁"}
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 text-center text-gray-400">
          <p className="text-sm">
            Free. No account required. Just your GitHub username.
          </p>
          <p className="text-xs text-gray-500 mt-2">
            Powered by GitHub API + custom collectible engine
          </p>
        </div>
      </div>
    </div>
  )
}