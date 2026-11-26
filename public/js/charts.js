/**
 * Fallback Demo Charts (Chart.js)
 * Renders Figma-matched charts whenever a Grafana iframe URL is not configured.
 * Once you set GRAFANA_LOAD_FORECAST_URL or GRAFANA_GRID_VS_SOLAR_URL in .env,
 * the corresponding canvas is replaced by the Grafana iframe automatically.
 */

(function () {
  const data = window.__DASHBOARD_DATA__;
  if (!data || typeof Chart === "undefined") return;

  // --------------------------------------------------------------------------
  // 1. 24-Hour Load Forecast & Peak Shaving (Dual-Axis Bar + Smooth Line)
  // --------------------------------------------------------------------------
  const forecastCanvas = document.getElementById("loadForecastChart");
  if (forecastCanvas && data.loadForecast) {
    const lf = data.loadForecast;

    const barColors = lf.buildingLoadKw.map((_, idx) =>
      idx === lf.highlightIndex ? "#f59642" : "#ffedd8"
    );

    new Chart(forecastCanvas, {
      data: {
        labels: lf.labels,
        datasets: [
          {
            type: "line",
            label: "Grid Price (€/kWh)",
            data: lf.gridPriceEur,
            yAxisID: "yPrice",
            borderColor: "#38a67d",
            backgroundColor: "#38a67d",
            borderWidth: 2.8,
            tension: 0.44,
            pointRadius: 0,
            pointHoverRadius: 4,
            order: 1,
          },
          {
            type: "bar",
            label: "Building Load (kW)",
            data: lf.buildingLoadKw,
            yAxisID: "yLoad",
            backgroundColor: barColors,
            borderRadius: { topLeft: 4, topRight: 4 },
            borderSkipped: "bottom",
            barPercentage: 0.62,
            categoryPercentage: 0.82,
            order: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "index", intersect: false },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: "#29296a",
            padding: 10,
            cornerRadius: 8,
          },
        },
        scales: {
          x: {
            grid: { display: false },
            border: { color: "#444655" },
            ticks: {
              color: "#373748",
              font: { family: "Outfit, sans-serif", size: 10, weight: "600" },
            },
          },
          yLoad: {
            type: "linear",
            position: "left",
            min: 0,
            max: 360,
            border: { display: false },
            grid: {
              color: "#d9dce6",
              tickBorderDash: [3, 4],
            },
            ticks: {
              stepSize: 90,
              color: "#8d90a3",
              font: { family: "Outfit, sans-serif", size: 10 },
              callback: (v) => `${v} kW`,
            },
          },
          yPrice: {
            type: "linear",
            position: "right",
            min: 0.05,
            max: 0.25,
            border: { display: false },
            grid: { drawOnChartArea: false },
            ticks: {
              stepSize: 0.05,
              color: "#8d90a3",
              font: { family: "Outfit, sans-serif", size: 10 },
              callback: (v) => `${Number(v).toFixed(2)} €`,
            },
          },
        },
      },
    });
  }

  // --------------------------------------------------------------------------
  // 2. Current Grid Load vs. Solar (Pie Chart with inside % labels)
  // --------------------------------------------------------------------------
  const pieCanvas = document.getElementById("gridSolarPieChart");
  if (pieCanvas && data.gridVsSolar) {
    const gs = data.gridVsSolar;

    // Minimal plugin to draw white percentage labels directly inside slices
    const sliceLabelsPlugin = {
      id: "sliceLabelsPlugin",
      afterDatasetsDraw(chart) {
        const { ctx } = chart;
        const meta = chart.getDatasetMeta(0);
        const percentages = [gs.gridPercent, gs.solarPercent];

        ctx.save();
        ctx.fillStyle = "#ffffff";
        ctx.font = "600 13px Outfit, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        meta.data.forEach((arc, index) => {
          const pos = arc.tooltipPosition();
          ctx.fillText(`${percentages[index]}%`, pos.x, pos.y);
        });
        ctx.restore();
      },
    };

    new Chart(pieCanvas, {
      type: "pie",
      data: {
        labels: ["Grid Energy", "Solar Energy"],
        datasets: [
          {
            data: [gs.gridPercent, gs.solarPercent],
            backgroundColor: ["#f59642", "#38a67d"],
            borderColor: "#ffffff",
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        rotation: -102, // Matches orange slice on upper-left quadrant
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: "#29296a",
            callbacks: {
              label: (ctx) => {
                const kw = ctx.dataIndex === 0 ? gs.gridKw : gs.solarKw;
                return ` ${ctx.label}: ${kw} kW (${ctx.parsed}%)`;
              },
            },
          },
        },
      },
      plugins: [sliceLabelsPlugin],
    });
  }
})();
