import { NextRequest, NextResponse } from "next/server"
import { saveSharedResult } from "@/lib/shared-results"
import { AnalysisResult } from "@/types"

export async function POST(request: NextRequest) {
  try {
    const body: AnalysisResult & { isPublic?: boolean } = await request.json()

    if (!body.id || !body.username || !body.collectible) {
      return NextResponse.json(
        { error: "Invalid result data" },
        { status: 400 }
      )
    }

    saveSharedResult(body, body.isPublic === true)

    return NextResponse.json({ success: true, id: body.id })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to save shared result" },
      { status: 500 }
    )
  }
}