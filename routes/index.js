const express = require("express");
const router = express.Router();

const grafanaConfig = require("../config/grafana");
const mockStats = require("../data/mockStats");

// Shared view context for layout, navbar, and agent sidebar
function baseContext(activeTab, pageTitle) {
  return {
    activeTab,
    pageTitle,
    user: mockStats.user,
    unreadAlertsCount: mockStats.unreadAlertsCount,
    grafana: grafanaConfig,
  };
}

const { getTemp } = require("../mqttTemp");

// Main Dashboard
router.get("/", (req, res) => {
  res.render("dashboard", {
    ...baseContext("dashboard", "Dashboard"),
    temp: getTemp(),
    kpis: mockStats.kpis,
    loadForecast: mockStats.loadForecast,
    gridVsSolar: mockStats.gridVsSolar,
  });
});

// Digital Twin Tab (placeholder ready for 3D viewer / iframe)
router.get("/digital-twin", (req, res) => {
  res.render("digital-twin", {
    ...baseContext("digital-twin", "Digital Twin"),
  });
});

// CCTV Tab (placeholder ready for camera feeds)
router.get("/cctv", (req, res) => {
  res.render("cctv", {
    ...baseContext("cctv", "CCTV"),
  });
});

// Alerts Tab
router.get("/alerts", (req, res) => {
  res.render("alerts", {
    ...baseContext("alerts", "Alerts"),
    alerts: mockStats.alerts,
  });
});

module.exports = router;
