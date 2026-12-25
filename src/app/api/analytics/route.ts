import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { event, properties, sessionId } = body

    if (!event || !sessionId) {
      return NextResponse.json(
        { error: "Event and sessionId are required" },
        { status: 400 }
      )
    }

    const analyticsEvent = {
      event,
      properties: properties || {},
      timestamp: new Date().toISOString(),
      sessionId,
    }

    // Store analytics event (in production, this would go to a database)
    // For now, we log it and return success
    console.log("Analytics event:", JSON.stringify(analyticsEvent))

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to record analytics" },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({ status: "ok" })
}
