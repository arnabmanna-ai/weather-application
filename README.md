# Weather Intelligence

A modern, responsive React web application that provides real-time weather analytics, 7-day atmospheric forecasts, daily temperature trend charts, and context-aware weather intelligence recommendations using public Open-Meteo APIs.

---

## 🌟 Project Overview

**Weather Intelligence** goes beyond simple weather forecasting by translating complex meteorological data (temperatures, wind speeds, WMO condition codes, humidity, rain probabilities, UV indices) into clear, actionable advice.

Whether planning outdoor sports, preparing for high heat or heavy rainfall, or commuting, Weather Intelligence gives users an immediate Outdoor Suitability Score and tailored daily recommendations.

No API keys or paid backend services are required.

---

## ✨ Features

- **City Search with Instant Feedback**: Fast city search using Open-Meteo Geocoding API with quick-access preset chips (**Chennai**, **Mumbai**, **InvalidCity123**, London, Tokyo, New York) and persistent search history.
- **Real-Time Current Weather Metrics**:
  - Current Temperature & Apparent ("Feels Like") Temperature.
  - Temperature Unit Switcher (°C / °F toggle).
  - Wind Speed (km/h) & Wind Direction indicator.
  - Barometric Pressure (hPa), Humidity (%), and Cloud Cover (%).
  - WMO Condition Codes mapped to human-readable weather labels and atmospheric icons.
  - Last updated timestamp.
- **7-Day Forecast Cards**:
  - Interactive cards showing Day Name, Date, Weather Icon, Min/Max Temperature with relative range bars, and Rain Probability (%).
- **Temperature & Trend Line Chart**:
  - Interactive Recharts visualization displaying 7-day Maximum and Minimum temperature curves along with optional Rain Probability bars.
- **Weather Intelligence Recommendations Engine**:
  - Outdoor Suitability Rating score (0–100 meter).
  - Contextual recommendations for:
    - High temperatures (>35°C): *"Stay hydrated and avoid prolonged outdoor exposure."*
    - Rain probability (>60%): *"Carry an umbrella and plan indoor activities."*
    - Pleasant weather (18°C–28°C, low rain/wind): *"Good day for outdoor activities."*
    - Cold weather (<10°C), strong winds (>35 km/h), high UV (>7), and thunderstorm warnings.
- **Robust Error Handling**:
  - Friendly alerts for invalid city names (e.g., `InvalidCity123`), empty search inputs, network failures, or API issues, complete with quick recovery suggestion buttons.
- **Responsive Mobile-First UI**:
  - Built with React, Vite, and Tailwind CSS.

---

## 📡 API Endpoints Used

All weather data is sourced from free, public **Open-Meteo** APIs:

1. **Geocoding API**:
   - **Endpoint**: `https://geocoding-api.open-meteo.com/v1/search`
   - **Purpose**: Converts city names into geographical coordinates (Latitude & Longitude).
   - **Example**:
     ```
     https://geocoding-api.open-meteo.com/v1/search?name=Chennai&count=1
     ```

2. **Forecast API**:
   - **Endpoint**: `https://api.open-meteo.com/v1/forecast`
   - **Purpose**: Retrieves current atmospheric metrics and a 7-day daily forecast.
   - **Example**:
     ```
     https://api.open-meteo.com/v1/forecast?latitude=13.08&longitude=80.27&current_weather=true&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto
     ```

---

## 🚀 Installation & Local Run Instructions

### Prerequisites
- Node.js version 18.x or higher
- npm 9.x or higher

### Steps

1. **Clone or Download the Repository**:
   ```bash
   git clone <repository-url>
   cd weather-intelligence
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   ```
   The application will be accessible locally at `http://localhost:3000`.

---

## 🛠️ Build Instructions

To generate an optimized production bundle:

```bash
npm run build
```

This command creates a static production build inside the `dist` directory.

To preview the production build locally:
```bash
npm run preview
```

---

## 🧪 Testing Scenarios

You can test the application using these preset test cases:

1. **Chennai**:
   - *Search*: `Chennai`
   - *Expected Outcome*: Loads current weather, 7-day forecast cards, temperature line chart, and hydration/warm climate advice.
2. **Mumbai**:
   - *Search*: `Mumbai`
   - *Expected Outcome*: Displays coastal weather metrics, precipitation chance, and outdoor activity suitability rating.
3. **InvalidCity123**:
   - *Search*: `InvalidCity123`
   - *Expected Outcome*: Triggers error handling banner with message: *"No city found matching 'InvalidCity123'. Please verify spelling or try another location."* together with direct quick-search buttons for valid cities.

---

## 🌐 Deployment Guidelines

### GitHub Repository Setup
1. Create a new repository on GitHub.
2. Push your code:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Weather Intelligence web application"
   git branch -M main
   git remote add origin https://github.com/<your-username>/weather-intelligence.git
   git push -u origin main
   ```

### Deploying to Cloudflare Pages

1. Log in to the [Cloudflare Dashboard](https://dash.cloudflare.com/) and navigate to **Workers & Pages**.
2. Click **Create Application** > **Pages** > **Connect to Git**.
3. Select your repository `weather-intelligence` and click **Begin setup**.
4. Configure the Build Settings:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Build Output Directory**: `dist`
5. Leave Environment Variables blank (no API keys required).
6. Click **Save and Deploy**. Cloudflare Pages will build and host your site on a free `*.pages.dev` domain.

---

## 📂 Project Structure

```
.
├── index.html
├── metadata.json
├── package.json
├── README.md
├── tsconfig.json
├── vite.config.ts
├── public/
│   └── favicon.svg
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── index.css
    ├── types/
    │   └── weather.ts
    ├── services/
    │   └── weatherApi.ts
    ├── utils/
    │   └── weatherUtils.ts
    └── components/
        ├── Header.tsx
        ├── SearchBar.tsx
        ├── CurrentWeatherCard.tsx
        ├── ForecastSection.tsx
        ├── TemperatureChart.tsx
        ├── IntelligenceRecommendations.tsx
        ├── ErrorMessage.tsx
        └── LoadingSkeleton.tsx
```

---

## 📄 License

Licensed under the Apache License, Version 2.0.
