const STORAGE_KEY = "weather-search-history";

export function saveCity(city) {
  try {
    const history = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    const next = [city, ...history.filter((item) => item.toLowerCase() !== city.toLowerCase())].slice(0, 8);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch { /* Storage may be unavailable in private browsing. */ }
}
