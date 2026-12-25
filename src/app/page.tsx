"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { fetchGitHubStats } from "@/lib/github"
import { formatNumber } from "@/lib/utils"
import { cn } from "@/lib/utils"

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
      await fetchGitHubStats(username)
      router.push(`/recap/${username}`)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4 text-red-500">MerryBits 🎄</h1>
          <h2 className="text-2xl font-bold mb-6">Let's see what you achieved this year.</h2>
          <p className="text-lg mb-8">Your year in code, wrapped in a little Christmas magic.</p>
          
          <form onSubmit={handleSubmit} className="max-w-lg mx-auto space-y-6">
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="username">
                GitHub username
              </label>
              <input
                id="username"
                name="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your GitHub username"
                className="w-full px-4 py-3 border border-gray-800 rounded-md focus:ring-red-500 focus:border-red-500"
                required
              />
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-red-600 text-white py-3 px-6 rounded-md font-medium hover:bg-red-700 disabled:opacity-60 disabled:cursor-not-allowed transition duration-300"
            >
              {loading ? "Loading..." : "Unwrap My Year 🎁"}
            </button>
          </form>
          
          {error && <p className="text-red-400">{error}</p>}
          
          <p className="mt-8 text-sm text-gray-400">
            Free. No account required. Just your GitHub username.
          </p>
        </div>
      </div>
    </div>
  )
}