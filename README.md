# Weather Intelligence

**Smart Weather Insights & Planning** — A responsive weather analytics and planning dashboard built with React, TypeScript, and Vite using the free, public Open-Meteo APIs.

## Overview

Weather Intelligence allows users to search for any city worldwide and immediately inspect live current conditions, a 7-day daily forecast, interactive temperature and precipitation charts, and practical rule-based planning recommendations derived directly from real-time meteorological data.

On initial load, the dashboard automatically loads weather data for **Chennai, India**.

## Features

- **City Search & Disambiguation**: Search any city via the Open-Meteo Geocoding API with Enter-key submission, empty-input validation, and quick switching across matching locations.
- **Current Weather Overview**: Displays city and country, coordinates, local timezone abbreviation, current temperature in Celsius, WMO weather condition and icon, feels-like temperature, relative humidity, wind speed, precipitation, and today's sunrise/sunset times.
- **Seven-Day Forecast**: Seven daily forecast cards showing day and date, weather icon, condition label, maximum and minimum temperatures, and precipitation probability.
- **Interactive Weather Charts**:
  - **Seven-Day Temperature Trend**: Dual-series SVG chart plotting daily high and low temperatures (°C) with interactive day inspection.
  - **Precipitation Probability**: Daily bar chart displaying 0–100% rain probability across the upcoming week.
- **Rule-Based Planning Recommendations**: Generates actionable recommendations (umbrella advisories, hydration reminders, wind precautions, layering guidance, and outdoor suitability) strictly from live Open-Meteo metrics.
- **Resilient State Handling**: Skeleton loading indicators, clear city-not-found messages, graceful network/API error handling, and one-click retry support.
- **Zero API Keys Required**: Uses public Open-Meteo HTTPS endpoints directly with no secrets or billing required.

## APIs Used

### 1. Open-Meteo Geocoding API

Endpoint:

`https://geocoding-api.open-meteo.com/v1/search`

Parameters:
- `name`
- `count=5`
- `language=en`
- `format=json`

Retrieves matching city names, countries, administrative regions, latitudes, and longitudes.

### 2. Open-Meteo Weather Forecast API

Endpoint:

`https://api.open-meteo.com/v1/forecast`

Parameters:

- `current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m`
- `daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset`
- `timezone=auto`
- `forecast_days=7`

## Technologies Used

- **React 19** with **TypeScript**
- **Vite** (build tool and development server)
- **Tailwind CSS v4**
- **Lucide React** (weather and UI icons)

## Local Setup Instructions

### Prerequisites

- Node.js 18+ and npm installed

### Installation

Clone the repository and install dependencies:

```bash
npm install
```

### Development Command

Start the local development server:

```bash
npm run dev
```

### Production Build Command

Generate the optimized static bundle in the `dist/` directory:

```bash
npm run build
```

### TypeScript Validation

Run TypeScript type checking:

```bash
npm run lint
```

## Deploying to Cloudflare Pages via Google AI Studio and GitHub

### 1. Connect Google AI Studio to GitHub

- Open the Weather Intelligence project in Google AI Studio App Build.
- Select the GitHub integration.
- Connect your GitHub account.
- Create or select the repository `weather-intelligence-l2`.
- Push the generated application directly from Google AI Studio to the GitHub `main` branch.
- Verify that Google AI Studio and GitHub show the same sync status.

### 2. Connect GitHub to Cloudflare Pages

- Log in to the [Cloudflare Dashboard](https://dash.cloudflare.com/).
- Navigate to **Workers & Pages → Create application → Pages → Connect to Git**.
- Authorize GitHub access through the approved account.
- Select the repository `poojamaheswaran/weather-intelligence-l2`.

### 3. Configure Build Settings

Use the following Cloudflare Pages configuration:

- **Framework preset:** React (Vite)
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Root directory:** `/`
- **Environment variables:** None required.

### 4. Deploy and Verify

- Start the Cloudflare Pages deployment.
- Verify that dependency installation and the production build complete successfully.
- Open the deployed application.
- Test city search, current weather, the 7-day forecast, interactive charts, and planning recommendations.
- Future pushes to the connected GitHub branch trigger automatic deployments.

## Testing Performed

The application was tested with the following scenarios:

- **Chennai, India:** Verified city search, current weather conditions, 7-day forecast, charts, and recommendations.
- **London, United Kingdom:** Verified that weather information and recommendations update correctly when another city is selected.
- **Invalid City:** Tested `InvalidCityXYZ123` and verified that the application displays an appropriate city-not-found error.
- **Dependency Installation:** `npm install` completed successfully.
- **Production Build:** `npm run build` completed successfully.
- **TypeScript Validation:** `npm run lint` completed successfully.

## Live Application

[Weather Intelligence – Cloudflare Pages](https://weather--intelligence-l2.pages.dev/)

## GitHub Repository

[Weather Intelligence – GitHub](https://github.com/poojamaheswaran/weather-intelligence-l2)

## API and Privacy Notes

- Weather information is retrieved from the public Open-Meteo APIs.
- No Gemini API key or private API credentials are required.
- No Firebase or Google Cloud billing integration is required.
- No private keys or sensitive customer or employee information are used.

## Project Purpose

This project was developed as part of the **Stack AI Foundation – AI Native App Building – Level 2** assignment to demonstrate AI-assisted application development, direct Google AI Studio to GitHub integration, public API integration, and Cloudflare Pages deployment.
