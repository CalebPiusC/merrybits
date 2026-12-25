import { NextRequest, NextResponse } from "next/server"

export async function GET() {
  try {
    // Admin dashboard stats - in production this would query a database
    const stats = {
      totalVisitors: 0,
      uniqueVisitors: 0,
      totalSearches: 0,
      successfulAnalyses: 0,
      collectiblesGenerated: 0,
      totalShares: 0,
      cardDownloads: 0,
    }

    return NextResponse.json(stats)
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to fetch admin stats" },
      { status: 500 }
    )
  }
}

export async function POST() {
  return NextResponse.json({ error: "Method not allowed" }, { status: 405 })
}
