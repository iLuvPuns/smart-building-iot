<<<<<<< HEAD
# Smart Building IoT Dashboard

A lightweight **Node.js + Express + Handlebars (`.hbs`)** web application matching the Figma dashboard draft, built with plug-and-play slots for importing graphs and stats from **Grafana**.

## Folder Structure

```text
smart-building-dashboard/
├── config/
│   └── grafana.js          # Central Grafana panel iframe URLs
├── data/
│   └── mockStats.js        # Demo/fallback data matching the Figma draft
├── public/
│   ├── css/styles.css      # Figma-matched styling & responsive layout
│   └── js/
│       ├── charts.js       # Fallback Chart.js graphs (shown until Grafana URLs are added)
│       └── agent.js        # Interactive right-side Agent chat
├── routes/
│   ├── index.js            # Page routes (/, /digital-twin, /cctv, /alerts)
│   └── api.js              # JSON endpoints (/api/stats, /api/agent)
├── views/
│   ├── layouts/main.hbs    # Shared frame (navbar + main panel + Agent panel)
│   ├── partials/           # navbar.hbs & agentPanel.hbs
│   ├── dashboard.hbs       # Main Dashboard view
│   ├── digital-twin.hbs    # Digital Twin placeholder
│   ├── cctv.hbs            # CCTV placeholder
│   └── alerts.hbs          # Alerts view
├── .env.example            # Copy to .env to configure PORT & Grafana URLs
├── package.json
└── server.js
```

## Quick Start

```bash
npm install
cp .env.example .env
npm start
```

Then open **http://localhost:3000** in your browser.

## Connecting Grafana Graphs & Stats

Every chart and KPI card in `views/dashboard.hbs` checks `config/grafana.js`.

1. In Grafana, enable iframe embedding in `grafana.ini`:
   ```ini
   [security]
   allow_embedding = true

   [auth.anonymous]
   enabled = true
   org_role = Viewer
   ```
2. Open a panel in Grafana -> **Share** -> **Embed** -> copy the `src` URL (e.g. `http://localhost:3001/d-solo/...`).
3. Paste the URL into `.env` (append `&theme=light&kiosk` for a clean white background):
   ```env
   GRAFANA_LOAD_FORECAST_URL=http://localhost:3001/d-solo/YOUR_UID/smart-building?orgId=1&panelId=2&theme=light&kiosk
   GRAFANA_GRID_VS_SOLAR_URL=http://localhost:3001/d-solo/YOUR_UID/smart-building?orgId=1&panelId=3&theme=light&kiosk
   ```
4. Restart the server (`npm start`). Any slot with a URL automatically switches from the local demo chart/stat to the live Grafana panel.

### Alternative: Keep Custom Figma KPI Cards with Live Data
If you prefer keeping the custom-styled KPI cards instead of Grafana iframes, leave the `GRAFANA_KPI_*` variables empty and update `data/mockStats.js` (or `routes/index.js` & `routes/api.js`) to pull live values from your database or Context Broker.
=======
# smart-building-iot
>>>>>>> 964c8eefee8338747463466e898c45367fd5fb3e
