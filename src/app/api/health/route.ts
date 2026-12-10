import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({ status: "ok", service: "sentinel-ai", timestamp: new Date().toISOString() });
}
