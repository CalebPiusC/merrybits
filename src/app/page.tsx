"use client"

"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { fetchGitHubStats } from "@/lib/github"
import { formatNumber } from "@/lib/utils"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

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
    <div className="min-h-screen bg-midnight-green text-off-white py-12">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4 text-christmas-red">MerryBits 🎄</h1>
          <h2 className="text-3xl font-bold mb-6">Let's see what you achieved this year.</h2>
          <p className="text-xl mb-8">
            Your year in code, wrapped in a little Christmas magic.
          </p>
          
          <form onSubmit={handleSubmit} className="max-w-lg mx-auto space-y-6">
            <div className="text-left">
              <Label htmlFor="username">GitHub username</Label>
              <Input
                id="username"
                name="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your GitHub username"
                className="w-full px-4 py-3 border border-gray-700 rounded-md bg-charcoal text-off-white focus:ring-christmas-red focus:border-christmas-red"
                required
              />
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-christmas-red text-off-white py-3 px-6 rounded-md font-medium hover:bg-red-700 disabled:opacity-60 disabled:cursor-not-allowed transition duration-300"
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