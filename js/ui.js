export const el = {
  form: document.querySelector(".input-container"),
  input: document.querySelector(".city-input"),
  dark: document.querySelector(".dark-mode-btn"),
  location: document.querySelector(".location-btn"),
  info: document.querySelector(".weather-info"),
  notFound: document.querySelector(".not-found"),
  searchPrompt: document.querySelector(".search-city"),
  status: document.querySelector(".status-message"),
  city: document.querySelector(".country-txt"),
  temp: document.querySelector(".temp-txt"),
  condition: document.querySelector(".condition-txt"),
  date: document.querySelector(".current-date-txt"),
  humidity: document.querySelector(".humidity-value-txt"),
  wind: document.querySelector(".wind-value-txt"),
  icon: document.querySelector(".weather-summary-img"),
  forecast: document.querySelector(".forecast-item-container"),
};

export function showView(view) {
  el.info.hidden = view !== "weather";
  el.notFound.hidden = view !== "not-found";
  el.searchPrompt.hidden = view !== "search";
}

export function setStatus(message = "", { loading = false, error = false } = {}) {
  el.status.textContent = message;
  el.status.classList.toggle("error", error);
  el.status.classList.toggle("loading", loading);
  el.status.setAttribute("aria-busy", String(loading));
}

export function renderWeather(data) {
  const { location, current } = data;
  el.city.textContent = location.name + (location.country ? `, ${location.country}` : "");
  el.temp.textContent = `${Math.round(current.temp_c)}°C`;
  el.condition.textContent = current.condition.text;
  el.date.textContent = formatLocalDate(location.localtime);
  el.humidity.textContent = `${current.humidity}%`;
  el.wind.textContent = `${current.wind_kph} km/h`;
  el.icon.src = current.condition.icon.startsWith("//") ? `https:${current.condition.icon}` : current.condition.icon;
  el.icon.alt = current.condition.text;
}

function formatLocalDate(localtime) {
  const date = localtime ? new Date(localtime.replace(" ", "T")) : new Date();
  return new Intl.DateTimeFormat(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" }).format(date);
}
