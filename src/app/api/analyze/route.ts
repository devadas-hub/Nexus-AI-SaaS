import { NextResponse } from "next/server";
import { assessThreat, type TelemetryEvent } from "@/lib/scoring";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const event = (await request.json()) as TelemetryEvent;
    return NextResponse.json({ assessment: assessThreat(event), analyzedAt: new Date().toISOString() });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Invalid event payload.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
