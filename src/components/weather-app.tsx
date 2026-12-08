"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity, ArrowDown, ArrowUp, ArrowUpRight, Cloud, CloudDrizzle, CloudFog,
  CloudLightning, CloudRain, CloudSnow, Compass, Droplets, Gauge, LocateFixed,
  MapPin, Moon, Search, Sun, Sunrise, Sunset, Thermometer, Wind, Eye,
  RefreshCw, Umbrella, X, CalendarDays
} from "lucide-react";
import type { WeatherResponse, Day, Hour } from "@/lib/weather";

const DEFAULT_LOCATION = "Chabua, Assam";
type Suggestion = { id: number; name: string; region: string; country: string; lat: number; lon: number };

function weatherIcon(text: string, size = 24) {
  const t = text.toLowerCase();
  if (t.includes("thunder")) return <CloudLightning size={size} />;
  if (t.includes("snow") || t.includes("sleet") || t.includes("ice")) return <CloudSnow size={size} />;
  if (t.includes("rain") || t.includes("drizzle") || t.includes("shower")) return <CloudRain size={size} />;
  if (t.includes("fog") || t.includes("mist")) return <CloudFog size={size} />;
  if (t.includes("cloud") || t.includes("overcast")) return <Cloud size={size} />;
  if (t.includes("sun") || t.includes("clear")) return <Sun size={size} />;
  return <CloudDrizzle size={size} />;
}

function formatHour(time: string) {
  return new Date(time.replace(" ", "T")).toLocaleTimeString([], { hour: "numeric" });
}
function weekday(date: string) {
  return new Date(`${date}T12:00:00`).toLocaleDateString([], { weekday: "short" });
}
function getTheme(data: WeatherResponse) {
  const text = data.current.condition.text.toLowerCase();
  const hour = Number(data.location.localtime.slice(11, 13));
  const night = data.current.is_day === 0 || hour < 6 || hour >= 19;
  if (text.includes("thunder")) return "storm";
  if (text.includes("snow") || text.includes("sleet") || text.includes("ice")) return "snow";
  if (text.includes("rain") || text.includes("drizzle") || text.includes("shower")) return "rain";
  if (text.includes("fog") || text.includes("mist")) return "mist";
  if (night) return "night";
  if (text.includes("cloud") || text.includes("overcast")) return "cloudy";
  return hour < 10 ? "morning" : hour >= 16 ? "evening" : "sunny";
}

function Atmosphere({ theme }: { theme: string }) {
  const rain = theme === "rain" || theme === "storm";
  const snow = theme === "snow";
  const cloudy = ["cloudy", "rain", "storm", "snow", "mist"].includes(theme);
  return (
    <div className={`atmosphere atmosphere-${theme}`} aria-hidden="true">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      {cloudy && <div className="cloud-layer"><span className="cloud-shape cloud-a" /><span className="cloud-shape cloud-b" /><span className="cloud-shape cloud-c" /></div>}
      {rain && <div className="rain-layer">{Array.from({ length: 46 }, (_, i) => <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 13) * -0.31}s`, animationDuration: `${0.75 + (i % 5) * 0.13}s` }} />)}</div>}
      {snow && <div className="snow-layer">{Array.from({ length: 34 }, (_, i) => <i key={i} style={{ left: `${(i * 29) % 100}%`, animationDelay: `${(i % 12) * -0.8}s`, animationDuration: `${5 + (i % 6)}s` }} />)}</div>}
      {theme === "storm" && <motion.div className="lightning" animate={{ opacity: [0, 0, 0.7, 0] }} transition={{ duration: 5.5, repeat: Infinity, times: [0, .78, .81, 1] }} />}
      {["sunny", "morning", "evening"].includes(theme) && <div className="sun-glow"><Sun size={86} strokeWidth={1} /></div>}
    </div>
  );
}

function Metric({ icon, label, value, detail }: { icon: React.ReactNode; label: string; value: string; detail: string }) {
  return <div className="metric-card"><div className="metric-top"><span className="metric-icon">{icon}</span><span>{label}</span></div><strong>{value}</strong><small>{detail}</small></div>;
}

export default function WeatherApp() {
  const [data, setData] = useState<WeatherResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [unit, setUnit] = useState<"C" | "F">("C");
  const [selectedDay, setSelectedDay] = useState(0);
  const [lastFetched, setLastFetched] = useState("");
  const searchRef = useRef<HTMLDivElement>(null);
  const theme = data ? getTheme(data) : "night";

  const loadWeather = useCallback(async (location: string) => {
    setLoading(true); setError(""); setSearchOpen(false); setSuggestions([]);
    try {
      const response = await fetch(`/api/weather?q=${encodeURIComponent(location)}`, { cache: "no-store" });
      const json = await response.json();
      if (!response.ok) throw new Error(json.error || "Unable to load weather.");
      setData(json); setSelectedDay(0); setLastFetched(new Date().toISOString());
      setQuery("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { void loadWeather(DEFAULT_LOCATION); }, [loadWeather]);

  useEffect(() => {
    const q = query.trim();
    if (q.length < 2) { setSuggestions([]); return; }
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const response = await fetch(`/api/search?q=${encodeURIComponent(q)}`, { signal: controller.signal });
        const json = await response.json();
        if (response.ok && Array.isArray(json)) setSuggestions(json);
      } catch { /* Ignore aborted autocomplete requests. */ }
    }, 280);
    return () => { window.clearTimeout(timer); controller.abort(); };
  }, [query]);

  useEffect(() => {
    const close = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) setSearchOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const useMyLocation = () => {
    if (!navigator.geolocation) { setError("Geolocation is not supported by this browser."); return; }
    setLoading(true); setError("");
    navigator.geolocation.getCurrentPosition(
      pos => void loadWeather(`${pos.coords.latitude},${pos.coords.longitude}`),
      err => { setLoading(false); setError(err.code === 1 ? "Location permission was denied. Search for a city instead." : "Could not determine your location."); },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 300000 }
    );
  };

  const current = data?.current;
  const forecast = data?.forecast.forecastday ?? [];
  const activeDay: Day | undefined = forecast[selectedDay];
  const hourly = useMemo(() => {
    if (!activeDay || !data) return [];
    const localNow = data.location.localtime;
    const today = localNow.slice(0, 10);
    if (activeDay.date === today) {
      const currentHour = Number(localNow.slice(11, 13));
      const future = activeDay.hour.filter(h => Number(h.time.slice(11, 13)) >= currentHour);
      return future.slice(0, 12);
    }
    return activeDay.hour.filter((_, i) => i % 2 === 0).slice(0, 12);
  }, [activeDay, data]);

  const temperature = (c: number, f: number) => `${Math.round(unit === "C" ? c : f)}°`;
  const refresh = () => data && void loadWeather(`${data.location.name}, ${data.location.country}`);
  const updatedTime = current?.last_updated ? new Date(current.last_updated.replace(" ", "T")).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) : "";

  return (
    <main className={`app-shell theme-${theme}`}>
      <Atmosphere theme={theme} />
      <div className="app-content">
        <header className="topbar">
          <a className="brand" href="#" aria-label="Atmos home"><span className="brand-mark"><Sun size={19} /></span><span>atmos<span className="brand-dot">.</span></span></a>
          <div className="top-actions">
            <div className="search-wrap" ref={searchRef}>
              <form className="search-box" onSubmit={e => { e.preventDefault(); if (query.trim()) void loadWeather(query.trim()); }}>
                <Search size={17} /><input aria-label="Search city" value={query} onFocus={() => setSearchOpen(true)} onChange={e => { setQuery(e.target.value); setSearchOpen(true); }} placeholder="Search city..." />
                {query && <button className="clear-search" type="button" onClick={() => setQuery("")} aria-label="Clear search"><X size={15} /></button>}
              </form>
              <AnimatePresence>
                {searchOpen && suggestions.length > 0 && <motion.div className="suggestions" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}>
                  {suggestions.map(s => <button key={s.id} onClick={() => void loadWeather(`${s.lat},${s.lon}`)}><MapPin size={15} /><span><b>{s.name}</b><small>{[s.region, s.country].filter(Boolean).join(", ")}</small></span></button>)}
                </motion.div>}
              </AnimatePresence>
            </div>
            <button className="icon-button" onClick={useMyLocation} title="Use my location" aria-label="Use my location"><LocateFixed size={18} /></button>
            <button className="unit-toggle" onClick={() => setUnit(unit === "C" ? "F" : "C")} aria-label="Toggle temperature unit"><span className={unit === "C" ? "chosen" : ""}>°C</span><i>/</i><span className={unit === "F" ? "chosen" : ""}>°F</span></button>
          </div>
        </header>

        {error && <div className="error-banner" role="alert"><span>{error}</span><button onClick={() => setError("")} aria-label="Dismiss error"><X size={16} /></button></div>}

        {loading && !data ? <div className="loading-state"><div className="loader-sun"><Sun size={34} /></div><p>Reading the sky...</p></div> : data && current ? <>
          <section className="hero">
            <div className="hero-copy">
              <div className="eyebrow"><span className="live-dot" /> LIVE WEATHER <span className="eyebrow-separator">/</span> {data.location.localtime.slice(0, 10)}</div>
              <div className="location-line"><MapPin size={17} /><span>{data.location.name}, {data.location.country}</span><button className="refresh-button" onClick={refresh} aria-label="Refresh weather"><RefreshCw size={14} /></button></div>
              <AnimatePresence mode="wait">
                <motion.div key={`${data.location.name}-${current.temp_c}`} className="temperature-line" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5 }}>
                  <span className="temperature">{temperature(current.temp_c, current.temp_f)}</span>
                  <div className="condition-block"><div className="condition-icon">{weatherIcon(current.condition.text, 39)}</div><b>{current.condition.text}</b><small>Feels like {temperature(current.feelslike_c, current.feelslike_f)}</small></div>
                </motion.div>
              </AnimatePresence>
              <p className="hero-description">{current.is_day ? "A little moment in the sunshine." : "The sky has its own quiet rhythm tonight."} <span>Make the most of it.</span></p>
              <div className="high-low"><span><ArrowUp size={15} /> {temperature(forecast[0]?.day.maxtemp_c ?? current.temp_c, forecast[0]?.day.maxtemp_f ?? current.temp_f)}</span><span><ArrowDown size={15} /> {temperature(forecast[0]?.day.mintemp_c ?? current.temp_c, forecast[0]?.day.mintemp_f ?? current.temp_f)}</span><small>Today's high / low</small></div>
            </div>
            <div className="hero-art" aria-hidden="true"><motion.div className="hero-orbit orbit-one" animate={{ rotate: 360 }} transition={{ duration: 70, repeat: Infinity, ease: "linear" }} /><motion.div className="hero-orbit orbit-two" animate={{ rotate: -360 }} transition={{ duration: 95, repeat: Infinity, ease: "linear" }} /><motion.div className="hero-weather-icon" animate={{ y: [0, -12, 0], rotate: [-2, 2, -2] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>{weatherIcon(current.condition.text, 110)}</motion.div></div>
          </section>

          <section className="forecast-panel glass-panel">
            <div className="section-heading"><div><span className="section-kicker">THE NEXT HOURS</span><h2>Hourly forecast</h2></div><span className="subtle-label">{activeDay?.date === data.location.localtime.slice(0, 10) ? "Rest of today" : activeDay ? weekday(activeDay.date) : ""}</span></div>
            <div className="hourly-scroll">
              {hourly.map((h: Hour, i) => <motion.div className="hour-item" key={h.time} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * .035 }}><span className="hour-time">{formatHour(h.time)}</span><span className="hour-icon">{weatherIcon(h.condition.text, 23)}</span><b>{temperature(h.temp_c, h.temp_f)}</b><small><Droplets size={11} /> {h.chance_of_rain}%</small></motion.div>)}
            </div>
          </section>

          <section className="lower-grid">
            <div className="weekly-panel glass-panel">
              <div className="section-heading"><div><span className="section-kicker">PLAN AHEAD</span><h2>Forecast outlook</h2></div><CalendarDays size={19} className="muted-icon" /></div>
              <div className="week-list">
                {forecast.map((day, i) => <button className={`day-row ${selectedDay === i ? "day-selected" : ""}`} key={day.date} onClick={() => setSelectedDay(i)}>
                  <span className="day-name">{i === 0 ? "Today" : weekday(day.date)}</span><span className="day-condition">{weatherIcon(day.day.condition.text, 20)}<small>{day.day.daily_chance_of_rain > 0 ? `${day.day.daily_chance_of_rain}%` : day.day.condition.text}</small></span>
                  <span className="day-range"><small>{temperature(day.day.mintemp_c, day.day.mintemp_f)}</small><i><span style={{ left: `${Math.max(0, Math.min(85, (day.day.mintemp_c + 5) * 2))}%`, width: `${Math.max(15, Math.min(85, (day.day.maxtemp_c - day.day.mintemp_c) * 3))}%` }} /></i><b>{temperature(day.day.maxtemp_c, day.day.maxtemp_f)}</b></span>
                </button>)}
              </div>
            </div>

            <div className="details-column">
              <div className="section-heading details-heading"><div><span className="section-kicker">THE CONDITIONS</span><h2>At a glance</h2></div></div>
              <div className="metrics-grid">
                <Metric icon={<Droplets size={18} />} label="Humidity" value={`${current.humidity}%`} detail="Relative humidity" />
                <Metric icon={<Wind size={18} />} label="Wind" value={`${Math.round(current.wind_kph)} km/h`} detail={`Direction ${current.wind_dir}`} />
                <Metric icon={<Sun size={18} />} label="UV index" value={`${current.uv}`} detail={current.uv <= 2 ? "Low exposure" : current.uv <= 5 ? "Moderate exposure" : current.uv <= 7 ? "High exposure" : "Very high exposure"} />
                <Metric icon={<Eye size={18} />} label="Visibility" value={`${current.vis_km} km`} detail="Horizontal visibility" />
                <Metric icon={<Gauge size={18} />} label="Pressure" value={`${Math.round(current.pressure_mb)} mb`} detail="Atmospheric pressure" />
                <Metric icon={<Thermometer size={18} />} label="Feels like" value={temperature(current.feelslike_c, current.feelslike_f)} detail={`Cloud cover ${current.cloud}%`} />
              </div>
              <div className="sun-card glass-panel">
                <div className="sun-card-title"><span className="section-kicker">DAYLIGHT</span><span>{activeDay?.astro.moon_phase ?? "Sun path"}</span></div>
                <div className="sun-track"><div className="sun-arc" /><div className="sun-track-line" /><Sun size={19} className="sun-track-icon" /></div>
                <div className="sun-times"><div><Sunrise size={17} /><span><small>Sunrise</small><b>{activeDay?.astro.sunrise ?? "--"}</b></span></div><div><Sunset size={17} /><span><small>Sunset</small><b>{activeDay?.astro.sunset ?? "--"}</b></span></div></div>
              </div>
            </div>
          </section>
          {data.alerts?.alert?.length ? <section className="alert-card"><CloudLightning size={18} /><div><b>Weather alert</b><span>{data.alerts.alert[0].headline || data.alerts.alert[0].event || "An active weather alert has been issued."}</span></div></section> : null}
          <footer className="footer"><span>ATMOS <i>·</i> WEATHER, IN MOTION</span><span>Updated {updatedTime || "just now"} <i>·</i> Data by WeatherAPI.com</span></footer>
        </> : !loading && <div className="empty-state"><Cloud size={38} /><h2>We couldn't read the sky.</h2><p>Check your connection or try another location.</p><button className="primary-button" onClick={() => void loadWeather(DEFAULT_LOCATION)}>Try again</button></div>}
      </div>
    </main>
  );
}
