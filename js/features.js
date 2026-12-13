import { conditionClass } from "./utils.js";

export function setWeatherBackground(condition, temperatureC, isDay) {
  document.body.classList.remove("clear", "clouds", "rain", "snow", "atmosphere", "hot", "night");
  document.body.classList.add(conditionClass(condition, temperatureC));
  if (!isDay) document.body.classList.add("night");
}

export function toggleDarkMode(button) {
  const enabled = document.body.classList.toggle("manual-dark");
  button.setAttribute("aria-pressed", String(enabled));
  button.title = enabled ? "Turn off dark mode" : "Turn on dark mode";
}
