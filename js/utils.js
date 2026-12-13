export function formatDate(value = new Date()) {
  return new Intl.DateTimeFormat(undefined, { weekday: "short", month: "short", day: "numeric" }).format(value);
}

export function formatForecastDate(isoDate, index) {
  if (index === 0) return "Today";
  const date = new Date(`${isoDate}T12:00:00`);
  return new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" }).format(date);
}

export function conditionClass(text, tempC) {
  const condition = text.toLowerCase();
  if (tempC >= 35) return "hot";
  if (condition.includes("snow") || condition.includes("sleet") || condition.includes("ice")) return "snow";
  if (condition.includes("rain") || condition.includes("drizzle") || condition.includes("shower") || condition.includes("thunder")) return "rain";
  if (condition.includes("cloud") || condition.includes("overcast")) return "clouds";
  if (condition.includes("fog") || condition.includes("mist") || condition.includes("haze") || condition.includes("smoke")) return "atmosphere";
  return "clear";
}

export function weatherIcon(url) {
  return url.startsWith("//") ? `https:${url}` : url;
}
