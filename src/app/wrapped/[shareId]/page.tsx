import { Metadata } from "next"
import { notFound } from "next/navigation"
import { getSharedResult } from "@/lib/shared-results"
import { formatNumber } from "@/lib/utils"
import { ShareableCards } from "@/components/cards/ShareableCards"

export async function generateMetadata({ params }: { params: Promise<{ shareId: string }> }): Promise<Metadata> {
  const { shareId } = await params
  const result = getSharedResult(shareId)

  if (!result) {
    return {
      title: "MerryBits | Result Not Found",
      description: "This MerryBits result was not found.",
    }
  }

  return {
    title: `${result.username}'s MerryBits | Christmas 2026`,
    description: `${result.username} unlocked the ${result.collectible.name} (${result.collectible.rarity}) — their Christmas 2026 developer collectible.`,
    openGraph: {
      title: `${result.username}'s MerryBits | Christmas 2026`,
      description: `I unlocked the ${result.collectible.name} — my Christmas 2026 developer collectible. Discover your own year in code.`,
      type: "website",
      url: `https://merrybits.dev/wrapped/${shareId}`,
      images: [
        {
          url: `https://merrybits.dev/api/og?username=${encodeURIComponent(result.username)}&collectible=${encodeURIComponent(result.collectible.name)}&rarity=${encodeURIComponent(result.collectible.rarity)}`,
          width: 1200,
          height: 630,
          alt: `${result.username}'s MerryBits collectible`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${result.username}'s MerryBits | Christmas 2026`,
      description: `I unlocked the ${result.collectible.name} — my Christmas 2026 developer collectible.`,
      images: [`https://merrybits.dev/api/og?username=${encodeURIComponent(result.username)}&collectible=${encodeURIComponent(result.collectible.name)}&rarity=${encodeURIComponent(result.collectible.rarity)}`],
    },
  }
}

export default async function WrappedPage({ params }: { params: Promise<{ shareId: string }> }) {
  const { shareId } = await params
  const result = getSharedResult(shareId)

  if (!result) {
    return (
      <div className="min-h-screen bg-midnight-green text-off-white flex items-center justify-center">
        <div className="max-w-md p-6 bg-charcoal rounded-lg text-center shadow-2xl border border-gray-700">
          <h2 className="text-xl font-bold mb-2 text-christmas-red">Result Not Found</h2>
          <p className="mb-6">This MerryBits result doesn't exist or hasn't been shared publicly.</p>
          <a href="/" className="text-christmas-red underline hover:text-red-400">
            Discover Your Own MerryBits 🎁
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-midnight-green text-off-white py-12">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-christmas-red">{result.username}'s Year in Code</h2>
            <p className="text-lg text-gray-300">Christmas 2026 Edition</p>
          </div>

          <ShareableCards result={result} />

          <div className="mt-12 text-center">
            <a href="/" className="text-christmas-red underline hover:text-red-400 font-medium">
              Discover Your Own MerryBits 🎁
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}