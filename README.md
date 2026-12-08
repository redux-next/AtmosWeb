# Atmos 🌤️

### Experience the Weather, Beautifully.

Atmos is a modern, responsive weather application built with **Next.js, React, and TypeScript**. It combines real-time weather information, detailed forecasts, location search, and immersive weather-responsive animations in a clean and intuitive interface.

From glowing sunshine and drifting clouds to rainfall, snowfall, and thunderstorms, Atmos brings weather conditions to life through dynamic visual experiences.

## 🌐 Live Demo

**Website:** https://atmoswebapp.netlify.app/

Explore Atmos directly in your browser. No installation is required.

---

## ✨ Features

### 🌍 Real-Time Weather Information

- Current temperature and weather conditions.
- Feels-like temperature.
- Humidity and atmospheric pressure.
- Wind speed and direction.
- Visibility and UV index.
- Cloud coverage and precipitation.
- Last weather update information.
- Location-specific weather details.

### 📍 Location Search

- Search for cities and locations worldwide.
- Dynamic location suggestions.
- Weather information for searched locations.
- GPS-based location detection, when supported.
- Location-specific forecasts.

### 📅 Weather Forecast

- Multi-day weather forecasts.
- Daily maximum and minimum temperatures.
- Hourly weather information.
- Rain and snow probability.
- Daily humidity and wind information.
- Sunrise and sunset times.
- Weather alerts when available.

### 🎨 Dynamic Weather Animations

Atmos adapts its visual atmosphere according to current weather conditions.

| Weather Condition | Visual Experience |
|---|---|
| ☀️ Sunny | Glowing sun and warm gradients |
| 🌅 Morning | Soft morning atmosphere |
| 🌇 Evening | Sunset-inspired gradients |
| 🌙 Night | Deep blue night environment |
| ☁️ Cloudy | Drifting cloud effects |
| 🌧️ Rain | Animated rainfall |
| ⛈️ Storm | Lightning and storm atmosphere |
| ❄️ Snow | Floating snow particles |
| 🌫️ Mist | Subtle atmospheric fog |

### 📱 Responsive Interface

- Desktop and mobile-friendly layouts.
- Responsive weather cards.
- Clean typography and visual hierarchy.
- Smooth transitions and interactions.
- Accessible interface elements.
- Optimized layouts for different screen sizes.

### ⚡ Application Experience

- Fast page rendering with Next.js.
- Server-side API integration.
- Loading and error states.
- Weather refresh functionality.
- Efficient location search.
- Centralized API communication.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | React web framework |
| React | User interface |
| TypeScript | Type safety |
| Tailwind CSS / CSS | Styling, depending on project configuration |
| WeatherAPI.com | Weather data provider |
| Next.js Route Handlers | Backend API endpoints |
| React Hooks | Application state and interactions |
| CSS Animations / React Native-inspired effects | Dynamic visual experience |
| Netlify / Vercel | Deployment options |

---

## 🏗️ Application Architecture

Atmos uses Next.js Route Handlers to communicate securely with WeatherAPI.com.

```text
                 USER
                  |
                  |
             ATMOS WEB APP
                  |
                  |
            NEXT.JS FRONTEND
                  |
                  |
           NEXT.JS API ROUTES
                  |
          +-------+-------+
          |               |
          |               |
     /api/weather    /api/search
          |               |
          +-------+-------+
                  |
                  |
             WEATHERAPI.COM
                  |
                  |
          WEATHER INFORMATION
```

### Why use Next.js API routes?

The WeatherAPI key stays on the server instead of being exposed in browser JavaScript.

The frontend communicates with the application's own API endpoints, which then retrieve the required weather information from WeatherAPI.com.

---

## 📂 Project Structure

The following is the recommended structure for the Atmos Next.js application. Adjust it to match your actual repository.

```text
Atmos/
│
├── public/
│   ├── favicon.ico
│   ├── logo.png
│   └── images/
│
├── src/
│   │
│   ├── app/
│   │   ├── api/
│   │   │   ├── weather/
│   │   │   │   └── route.ts
│   │   │   │
│   │   │   └── search/
│   │   │       └── route.ts
│   │   │
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   ├── components/
│   │   ├── weather/
│   │   ├── ui/
│   │   └── home-client.tsx
│   │
│   ├── lib/
│   │   └── weather-api.ts
│   │
│   └── types/
│       └── weather.ts
│
├── .env.local
├── .gitignore
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

Before running Atmos locally, install:

- Node.js (LTS recommended)
- npm
- Git
- A WeatherAPI.com account and API key

### 1. Clone the Repository

```bash
git clone https://github.com/redux-next/AtmosWeb.git

cd AtmosWeb
```

If you use a fork, replace the repository URL with your fork's URL.

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the project root.

```env
WEATHERAPI_KEY=YOUR_WEATHERAPI_KEY
WEATHER_FORECAST_DAYS=3
```

Replace `YOUR_WEATHERAPI_KEY` with your actual WeatherAPI.com API key.

**Important:** Never expose the WeatherAPI key through a `NEXT_PUBLIC_` environment variable.

### 4. Start the Development Server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

Atmos should now be running locally.

---

## 🌦️ WeatherAPI Integration

Atmos uses [WeatherAPI.com](https://www.weatherapi.com/) to retrieve weather information.

### API Services

| WeatherAPI Endpoint | Purpose |
|---|---|
| `/v1/current.json` | Current weather |
| `/v1/forecast.json` | Weather forecast |
| `/v1/search.json` | Location search |

### Internal Atmos API Routes

| Atmos Route | Method | Description |
|---|---|---|
| `/api/weather?q={location}` | GET | Returns current weather and forecast |
| `/api/search?q={query}` | GET | Returns matching locations |

### Weather Features Supported

- Current conditions.
- Forecast information.
- Hourly weather data.
- Astronomy information.
- Rain probability.
- Weather alerts, when available from the provider.

The number of forecast days can be configured using `WEATHER_FORECAST_DAYS`, subject to your WeatherAPI subscription.

---

## ⚙️ Environment Variables

| Variable | Required | Description |
|---|---|---|
| `WEATHERAPI_KEY` | Yes | Private WeatherAPI.com key |
| `WEATHER_FORECAST_DAYS` | No | Number of forecast days; defaults to 3 |

Example:

```env
WEATHERAPI_KEY=your_api_key
WEATHER_FORECAST_DAYS=3
```

Do not commit `.env.local` to GitHub.

---

## 📱 Android Integration

Atmos also has a companion Android application built using **Expo and React Native**.

The Android application communicates with the deployed Atmos Next.js API.

```text
          ATMOS WEB
              |
              |
        NEXT.JS API
              |
              |
        WEATHERAPI.COM
              |
              |
        ATMOS ANDROID
        (EXPO / REACT NATIVE)
```

### Companion Android Application

- Native Android experience.
- Animated weather backgrounds.
- GPS-based weather.
- City search.
- Hourly and daily forecasts.
- WeatherAPI integration.

The Android application has its own repository and README.

---

## ☁️ Deployment

Atmos can be deployed to platforms that support Next.js.

### Option 1: Vercel

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Configure the environment variables.
4. Deploy the application.

Add the following environment variables in project settings:

```env
WEATHERAPI_KEY=YOUR_WEATHERAPI_KEY
WEATHER_FORECAST_DAYS=3
```

Vercel will build and deploy the application.

### Option 2: Netlify

1. Connect the GitHub repository to Netlify.
2. Configure the Next.js build integration.
3. Add the environment variables.
4. Deploy the application.

Make sure the deployment environment supports the Next.js features used by your project, including Route Handlers.

### Production Checklist

- [ ] Configure production WeatherAPI key.
- [ ] Verify `/api/weather`.
- [ ] Verify `/api/search`.
- [ ] Confirm location search works.
- [ ] Confirm forecasts load correctly.
- [ ] Test weather animations.
- [ ] Test responsive layouts.
- [ ] Verify error and loading states.
- [ ] Confirm HTTPS is enabled.
- [ ] Verify the deployed backend works with Atmos Android.

---

## 🧪 Development & Validation

Run the following commands before deploying:

### Start Development Server

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

### Start Production Server Locally

```bash
npm run start
```

### Lint

```bash
npm run lint
```

### TypeScript Validation

```bash
npx tsc --noEmit
```

---

## 🔐 Security

Atmos follows a server-side API architecture.

- WeatherAPI credentials are stored in server environment variables.
- API keys are not exposed through frontend environment variables.
- Weather requests are handled through Next.js Route Handlers.
- Environment files are excluded from version control.
- Production API communication should use HTTPS.

Never upload API keys, private credentials, or deployment secrets to a public repository.

---

## 🛣️ Roadmap

Potential future improvements:

- [ ] Interactive weather maps.
- [ ] Animated precipitation radar.
- [ ] Advanced weather visualization.
- [ ] Air quality information.
- [ ] Weather history and trends.
- [ ] Favorite cities.
- [ ] Multiple saved locations.
- [ ] Severe-weather notifications.
- [ ] Progressive Web App enhancements.
- [ ] Improved offline support.
- [ ] More detailed atmospheric animations.
- [ ] Accessibility and localization improvements.
- [ ] Weather widgets and mobile integrations.

---

## 🤝 Contributing

Contributions, suggestions, and improvements are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Test the application.
5. Submit a pull request.

```bash
git checkout -b feature/your-feature-name

git add .

git commit -m "feat: describe your changes"

git push origin feature/your-feature-name
```

---

## 📄 License

This project is currently provided for personal learning and development.

Add a `LICENSE` file to the repository before distributing the project under an open-source license.

---

## 👨‍💻 Developer

**GYANAM**

Full-Stack Developer · Android Developer · AI/ML Enthusiast

Building modern digital experiences with a focus on user experience, software engineering, and practical problem-solving.

- GitHub: https://github.com/redux-next
- Portfolio: https://gyanamdev.vercel.app

---

<p align="center">

### Atmos

**Experience the weather, beautifully.**

Built with Next.js, React, TypeScript, and WeatherAPI.com.

</p>