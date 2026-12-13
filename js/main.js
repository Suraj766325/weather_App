import { fetchWeather } from "./api.js";
import { el, renderWeather, setStatus, showView } from "./ui.js";
import { renderForecast } from "./forecast.js";
import { setWeatherBackground, toggleDarkMode } from "./features.js";
import { saveCity } from "./storage.js";

let requestController;

el.form.addEventListener("submit", (event) => {
  event.preventDefault();
  const city = el.input.value.trim();
  if (!city) {
    setStatus("Enter a city name to search.", { error: true });
    el.input.focus();
    return;
  }
  updateWeather(city);
});

el.dark.addEventListener("click", () => toggleDarkMode(el.dark));

el.location.addEventListener("click", () => {
  if (!navigator.geolocation) {
    setStatus("Location is not supported by this browser.", { error: true });
    return;
  }
  setStatus("Finding your location…", { loading: true });
  navigator.geolocation.getCurrentPosition(
    ({ coords }) => updateWeather(`${coords.latitude},${coords.longitude}`),
    (error) => {
      const message = error.code === error.PERMISSION_DENIED
        ? "Location permission was denied. Allow location access in your browser to use this feature."
        : error.code === error.TIMEOUT
          ? "Location request timed out. Please try again."
          : "Could not determine your location. Check your device settings and try again.";
      setStatus(message, { error: true });
    },
    { enableHighAccuracy: false, timeout: 12000, maximumAge: 300000 },
  );
});

async function updateWeather(query) {
  requestController?.abort();
  requestController = new AbortController();
  const { signal } = requestController;
  setStatus("Loading weather…", { loading: true });
  el.form.querySelector(".search-btn").disabled = true;
  try {
    const data = await fetchWeather(query, { signal });
    if (signal.aborted) return;
    renderWeather(data);
    showView("weather");
    renderForecast(data);
    setWeatherBackground(data.current.condition.text, data.current.temp_c, data.current.is_day === 1);
    saveCity(data.location.name);
    setStatus("");
  } catch (error) {
    if (error.name === "AbortError") return;
    if (error.message === "City Not Found") {
      showView("not-found");
      setStatus("");
    } else {
      setStatus(error.message || "Something went wrong. Please try again.", { error: true });
    }
  } finally {
    if (requestController?.signal === signal) el.form.querySelector(".search-btn").disabled = false;
  }
}
