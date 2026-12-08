export type WeatherCondition = { text: string; icon: string; code: number };
export type WeatherLocation = {
  name: string; region: string; country: string; localtime: string; tz_id: string;
};
export type Hour = {
  time: string; temp_c: number; temp_f: number; chance_of_rain: number;
  chance_of_snow: number; humidity: number; wind_kph: number;
  condition: WeatherCondition; is_day: number;
};
export type Day = {
  date: string;
  day: {
    maxtemp_c: number; mintemp_c: number; maxtemp_f: number; mintemp_f: number;
    avgtemp_c: number; daily_chance_of_rain: number; daily_chance_of_snow: number;
    avghumidity: number; maxwind_kph: number; uv: number;
    condition: WeatherCondition;
  };
  astro: { sunrise: string; sunset: string; moon_phase: string };
  hour: Hour[];
};
export type WeatherResponse = {
  location: WeatherLocation;
  current: {
    temp_c: number; temp_f: number; feelslike_c: number; feelslike_f: number;
    humidity: number; wind_kph: number; wind_dir: string; pressure_mb: number;
    vis_km: number; uv: number; cloud: number; is_day: number;
    precip_mm: number; condition: WeatherCondition; last_updated: string;
  };
  forecast: { forecastday: Day[] };
  alerts?: { alert: Array<{ headline: string; severity?: string; event?: string }> };
};
