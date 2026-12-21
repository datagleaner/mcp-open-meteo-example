// Thin, typed wrappers over Open-Meteo's public endpoints. Every function
// throws an Error with a readable message on a non-2xx response, so the MCP
// layer can return it as a tool error instead of crashing.
const GEO = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST = "https://api.open-meteo.com/v1/forecast";

async function getJson(url: string): Promise<any> {
  const res = await fetch(url, { headers: { "user-agent": "mcp-open-meteo-example/0.1" } });
  if (!res.ok) throw new Error(`Open-Meteo returned HTTP ${res.status}`);
  return res.json();
}

export async function geocode(name: string, count = 3) {
  const u = `${GEO}?name=${encodeURIComponent(name)}&count=${count}&format=json`;
  const data = await getJson(u);
  return (data.results ?? []).map((r: any) => ({
    name: r.name, country: r.country, admin1: r.admin1,
    latitude: r.latitude, longitude: r.longitude, timezone: r.timezone,
  }));
}

export async function forecast(latitude: number, longitude: number, days = 3) {
  const u = `${FORECAST}?latitude=${latitude}&longitude=${longitude}` +
    `&daily=temperature_2m_max,temperature_2m_min,precipitation_sum&current=temperature_2m,wind_speed_10m` +
    `&timezone=auto&forecast_days=${days}`;
  return getJson(u);
}
