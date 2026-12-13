# Weather PRO

A responsive weather dashboard recreated from the supplied report with HTML, CSS, and vanilla JavaScript modules. It uses WeatherAPI for live current conditions and five-day forecasts, Chart.js for the temperature chart, and browser geolocation for nearby weather.

## Configure WeatherAPI

The project includes `js/config.js` locally with the WeatherAPI key supplied for this project. That file is ignored by Git. If you replace or rotate the key, edit `API_KEY` in `js/config.js`.

This is a browser-only app, so the API key is visible in DevTools and network requests. The `.gitignore` entry helps prevent accidentally committing the local config file; it does not hide the key from visitors. Use a server-side proxy for a public deployment.

Weather data is fetched from WeatherAPI's `forecast.json` endpoint with `days=5`. A single response supplies both current conditions and daily forecast data.

## Run locally

1. Open this folder in VS Code.
2. Install or enable the Live Server extension if needed.
3. Right-click `index.html` and select **Open with Live Server**.
4. Search for a city, or select the location button and allow browser location access.

The page uses ES modules, so open it through Live Server or another local HTTP server rather than `file://`.

## Features

- City search with button and Enter submission, validation, loading feedback, and API/network errors.
- Current temperature, condition, date, humidity, wind, and live weather icon.
- Five daily forecast cards and a temperature chart that refreshes for each search.
- Current-location lookup with permission and timeout messages.
- Weather-based gradients, manual dark-mode styling, responsive forecast cards, and motion-reduced support.

All application behavior is implemented with vanilla JavaScript. Chart.js and Google Fonts/Material Symbols are loaded from CDNs.
