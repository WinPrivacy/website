import { NextResponse } from "next/server"
import { LumaEvent } from "@/types/luma"

// In-memory cache for Luma events
let cachedData: LumaEventsResponse | null = null
let cachedAt: number = 0
const CACHE_DURATION_MS = 5 * 60 * 1000 // 5 minutes

// Only the fields actually used in this API route
interface LumaEventsResponse {
    events_hosting?: LumaEvent[]
    events_past?: LumaEvent[]
}

interface MirrorTextNode {
    text: string
    type: string
}
interface MirrorNode {
    type: string
    content?: MirrorTextNode[]
}
interface DescriptionMirror {
    type: string
    content: MirrorNode[]
}
interface LumaEventDetail {
    description_mirror?: DescriptionMirror
}

function extractPlainTextFromMirror(mirror: DescriptionMirror | undefined, maxParagraphs = 3): string {
    if (!mirror || !Array.isArray(mirror.content)) return ""
    const paragraphs: string[] = []
    for (const node of mirror.content) {
        if (node.type === "paragraph" && node.content) {
            const text = node.content.map((c) => c.text).join("")
            if (text) paragraphs.push(text)
        }
        if (paragraphs.length >= maxParagraphs) break
    }
    return paragraphs.join("\n\n")
}

export async function GET() {
    const now = Date.now()
    if (cachedData && now - cachedAt < CACHE_DURATION_MS) {
        return NextResponse.json(cachedData)
    }
    const res = await fetch("https://api.lu.ma/user/profile/events?username=usr-6G0zM9awWR2gCH9")
    if (!res.ok) {
        return NextResponse.json({ error: "Failed to fetch events from Luma." }, { status: 500 })
    }
    const data: LumaEventsResponse = await res.json()
    if (Array.isArray(data.events_hosting)) {
        // Fetch details for each event in parallel
        const detailedEvents = await Promise.all(
            data.events_hosting.map(async (event) => {
                try {
                    const detailRes = await fetch(`https://api.lu.ma/event/get?event_api_id=${event.api_id}`)
                    if (!detailRes.ok) return { ...event, description: "" }
                    const detail: LumaEventDetail = await detailRes.json()
                    const plainDesc = extractPlainTextFromMirror(detail.description_mirror)
                    return { ...event, description: plainDesc }
                } catch {
                    return { ...event, description: "" }
                }
            })
        )
        data.events_hosting = detailedEvents
    }
    cachedData = data
    cachedAt = now
    return NextResponse.json(data)
}
