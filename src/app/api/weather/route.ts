import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const key = process.env.WEATHERAPI_KEY;
  if (!key) {
    return NextResponse.json({ error: "Weather service is not configured. Add WEATHERAPI_KEY to .env.local." }, { status: 503 });
  }

  const q = request.nextUrl.searchParams.get("q")?.trim();
  const configuredDays = Number(process.env.WEATHER_FORECAST_DAYS || 3);
  const maxDays = Number.isFinite(configuredDays) ? Math.min(14, Math.max(1, Math.floor(configuredDays))) : 3;
  const rawDays = Number(request.nextUrl.searchParams.get("days") || maxDays);
  const days = Number.isFinite(rawDays) ? Math.min(maxDays, Math.max(1, Math.floor(rawDays))) : maxDays;

  if (!q || q.length > 120) {
    return NextResponse.json({ error: "Enter a valid city or location." }, { status: 400 });
  }

  const url = new URL("https://api.weatherapi.com/v1/forecast.json");
  url.searchParams.set("key", key);
  url.searchParams.set("q", q);
  url.searchParams.set("days", String(days));
  url.searchParams.set("aqi", "no");
  url.searchParams.set("alerts", "yes");

  try {
    const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(12000) });
    const data = await response.json();

    if (!response.ok) {
      const message = data?.error?.message || "Weather provider could not complete the request.";
      const status = response.status === 400 ? 404 : response.status === 401 ? 503 : 502;
      return NextResponse.json({ error: message }, { status });
    }

    return NextResponse.json(data, {
      headers: { "Cache-Control": "no-store, max-age=0", "X-Content-Type-Options": "nosniff" }
    });
  } catch {
    return NextResponse.json({ error: "Weather service timed out. Please try again." }, { status: 504 });
  }
}
