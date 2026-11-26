/**
 * Central Grafana Panel Configuration
 * -----------------------------------
 * Populate any URL via your .env file (or directly here) to automatically
 * replace the corresponding placeholder/demo chart or KPI card with a live
 * Grafana iframe.
 *
 * Example Grafana solo panel URL:
 *   http://localhost:3001/d-solo/abc123/smart-building?orgId=1&panelId=2&theme=light&refresh=30s
 */

module.exports = {
  // Base Grafana URL (handy if you build dynamic links later)
  baseUrl: process.env.GRAFANA_BASE_URL || "",

  // Main dashboard graph slots
  charts: {
    loadForecast: process.env.GRAFANA_LOAD_FORECAST_URL || "",
    gridVsSolar: process.env.GRAFANA_GRID_VS_SOLAR_URL || "",
  },

  // Top 5 KPI card slots (leave empty to keep styled HTML cards fed by /api/stats)
  kpis: {
    battery: process.env.GRAFANA_KPI_BATTERY_URL || "",
    occupancy: process.env.GRAFANA_KPI_OCCUPANCY_URL || "",
    evChargers: process.env.GRAFANA_KPI_EV_URL || "",
    savings: process.env.GRAFANA_KPI_SAVINGS_URL || "",
    peakEvent: process.env.GRAFANA_KPI_PEAK_URL || "",
  },
};
