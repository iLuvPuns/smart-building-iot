/**
 * Demo / Fallback Data matching the Figma draft.
 * Replace these values with live queries to your database, Context Broker,
 * MQTT cache, or Grafana HTTP API when ready.
 */

const dashboardData = {
  user: {
    name: "Mylonas Ioannis",
    initials: "MI",
  },
  unreadAlertsCount: 1,

  kpis: {
    battery: {
      percentage: "65%",
      capacity: "120 kWh",
    },
    occupancy: {
      rate: "68%",
      avgTemp: "23°C",
    },
    evChargers: {
      charging: "12/16",
      loadShifted: "4",
    },
    savings: {
      today: "€145.20",
    },
    peakEvent: {
      time: "14:00",
      preCooling: "ON",
    },
  },

  loadForecast: {
    labels: [
      "00:00", "02:00", "04:00", "06:00", "08:00", "10:00",
      "12:00", "14:00", "16:00", "18:00", "20:00", "22:00",
    ],
    // Building Load (kW) bars
    buildingLoadKw: [68, 76, 84, 114, 124, 192, 208, 192, 140, 84, 68, 44],
    highlightIndex: 4, // 08:00 highlighted in orange
    // Grid Price (€/kWh) smooth curve
    gridPriceEur: [0.10, 0.105, 0.135, 0.195, 0.18, 0.128, 0.118, 0.132, 0.172, 0.196, 0.194, 0.148],
    metrics: {
      peakLoadReduced: "45 kW",
      targetPeakLimit: "180 kW",
      shiftedEvLoad: "35 kWh",
    },
  },

  gridVsSolar: {
    gridKw: 45,
    solarKw: 120,
    totalKw: 165,
    gridPercent: 28,
    solarPercent: 72,
  },

  alerts: [
    {
      id: 1,
      severity: "warning",
      title: "Predicted Peak Pricing Event at 14:00",
      description:
        "Grid tariff expected to reach €0.20/kWh. Pre-cooling mode is active and 4 EV chargers have been scheduled for load shifting.",
      timestamp: "Today, 07:15",
      zone: "Facility-Wide",
    },
  ],
};

module.exports = dashboardData;
