const express = require("express");
const router = express.Router();
const mockStats = require("../data/mockStats");

/**
 * GET /api/stats
 * Returns current KPI and chart data as JSON.
 * Useful if you prefer polling live sensor/Grafana/Context Broker data
 * into the custom HTML KPI cards instead of using Grafana iframes.
 */
router.get("/stats", (req, res) => {
  res.json({
    kpis: mockStats.kpis,
    loadForecast: mockStats.loadForecast,
    gridVsSolar: mockStats.gridVsSolar,
  });
});

/**
 * POST /api/agent
 * Simple chat endpoint for the right-hand Agent sidebar.
 * Replace the mock logic below with your LLM / IoT Agent API call.
 */
router.post("/agent", (req, res) => {
  const message = (req.body.message || "").trim().toLowerCase();

  let reply =
    "I can help monitor battery reserves, peak shaving schedules, solar generation, and EV chargers. What would you like to check?";

  if (message.includes("battery") || message.includes("reserve")) {
    reply = `Battery reserve is currently at ${mockStats.kpis.battery.percentage} (${mockStats.kpis.battery.capacity}).`;
  } else if (message.includes("solar") || message.includes("grid")) {
    reply = `Solar is supplying ${mockStats.gridVsSolar.solarKw} kW (${mockStats.gridVsSolar.solarPercent}%) and the grid is supplying ${mockStats.gridVsSolar.gridKw} kW (${mockStats.gridVsSolar.gridPercent}%) out of ${mockStats.gridVsSolar.totalKw} kW total load.`;
  } else if (message.includes("ev") || message.includes("charger")) {
    reply = `There are ${mockStats.kpis.evChargers.charging} EV chargers active, with ${mockStats.kpis.evChargers.loadShifted} sessions currently load-shifted.`;
  } else if (message.includes("peak") || message.includes("price")) {
    reply = `Next peak pricing event is predicted at ${mockStats.kpis.peakEvent.time}. Pre-cooling is ${mockStats.kpis.peakEvent.preCooling}, targeting a ${mockStats.loadForecast.metrics.targetPeakLimit} limit.`;
  } else if (message.includes("saving")) {
    reply = `Today's estimated energy savings are ${mockStats.kpis.savings.today}.`;
  } else if (message.includes("temp") || message.includes("occupancy")) {
    reply = `Current average occupancy is ${mockStats.kpis.occupancy.rate} with an indoor temperature of ${mockStats.kpis.occupancy.avgTemp}.`;
  }

  const now = new Date();
  const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });

  res.json({ reply, time });
});

module.exports = router;
