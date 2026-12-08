import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const key = process.env.WEATHERAPI_KEY;
  const q = request.nextUrl.searchParams.get("q")?.trim();

  if (!key) return NextResponse.json({ error: "Weather service is not configured." }, { status: 503 });
  if (!q || q.length < 2 || q.length > 80) return NextResponse.json([], { status: 200 });

  const url = new URL("https://api.weatherapi.com/v1/search.json");
  url.searchParams.set("key", key);
  url.searchParams.set("q", q);

  try {
    const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(8000) });
    const data = await response.json();
    if (!response.ok) return NextResponse.json({ error: data?.error?.message || "Search failed." }, { status: 502 });
    return NextResponse.json(Array.isArray(data) ? data.slice(0, 6) : []);
  } catch {
    return NextResponse.json({ error: "Search is temporarily unavailable." }, { status: 502 });
  }
}
