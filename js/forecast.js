import { el } from "./ui.js";
import { formatForecastDate, weatherIcon } from "./utils.js";

let chart;

export function renderForecast(data) {
  const days = data.forecast.forecastday.slice(0, 5);
  el.forecast.replaceChildren(...days.map((day, index) => {
    const card = document.createElement("article");
    card.className = "forecast-item";
    const date = document.createElement("p");
    date.className = "forecast-date";
    date.textContent = formatForecastDate(day.date, index);
    const icon = document.createElement("img");
    icon.className = "forecast-icon";
    icon.src = weatherIcon(day.day.condition.icon);
    icon.alt = day.day.condition.text;
    const temp = document.createElement("p");
    temp.className = "forecast-temp";
    temp.textContent = `${Math.round(day.day.maxtemp_c)}° / ${Math.round(day.day.mintemp_c)}°C`;
    card.append(date, icon, temp);
    return card;
  }));

  const labels = days.map((day, index) => formatForecastDate(day.date, index));
  const temps = days.map((day) => Math.round(day.day.avgtemp_c * 10) / 10);
  const canvas = document.getElementById("chart");
  if (chart) chart.destroy();
  if (!window.Chart) return;
  const ctx = canvas.getContext("2d");
  const gradient = ctx.createLinearGradient(0, 0, 0, 250);
  gradient.addColorStop(0, "rgba(73, 169, 255, .3)");
  gradient.addColorStop(1, "rgba(73, 169, 255, 0)");
  chart = new window.Chart(ctx, {
    type: "line",
    data: { labels, datasets: [{ label: "Avg temperature (°C)", data: temps, borderColor: "#49a9ff", backgroundColor: gradient, fill: true, tension: .35, pointRadius: 4, pointHoverRadius: 6, pointBackgroundColor: "#49a9ff" }] },
    options: {
      maintainAspectRatio: false,
      responsive: true,
      plugins: { legend: { labels: { color: "rgba(255,255,255,.75)", usePointStyle: true, boxWidth: 30 } }, tooltip: { callbacks: { label: (item) => ` ${item.parsed.y}°C` } } },
      scales: {
        x: { grid: { color: "rgba(0,0,0,.08)" }, ticks: { color: "rgba(255,255,255,.65)" } },
        y: { grid: { color: "rgba(0,0,0,.08)" }, ticks: { color: "rgba(255,255,255,.65)", callback: (value) => `${value}°` } },
      },
    },
  });
}
