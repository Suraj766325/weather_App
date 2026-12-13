import { API_KEY } from "./config.js";

const BASE_URL = "https://api.weatherapi.com/v1";

export async function fetchWeather(query, { signal } = {}) {
  if (!API_KEY || API_KEY === "YOUR_WEATHERAPI_KEY") {
    throw new Error("Add your WeatherAPI key in js/config.js before searching.");
  }
  const params = new URLSearchParams({ key: API_KEY, q: String(query), days: "5", aqi: "no", alerts: "no" });
  let response;
  try {
    response = await fetch(`${BASE_URL}/forecast.json?${params}`, { signal });
  } catch (error) {
    if (error.name === "AbortError") throw error;
    throw new Error("Could not reach WeatherAPI. Check your internet connection and try again.");
  }
  const payload = await response.json().catch(() => ({}));
  if (!response.ok || payload.error) {
    const code = payload.error?.code;
    if (code === 1006) throw new Error("City Not Found");
    if (code === 2006 || code === 2007 || code === 2008) throw new Error("WeatherAPI rejected the key. Check js/config.js and your API plan.");
    throw new Error(payload.error?.message || "Weather data could not be loaded. Please try again.");
  }
  return payload;
}
