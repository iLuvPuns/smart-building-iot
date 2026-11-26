require("dotenv").config();

const path = require("path");
const express = require("express");
const hbs = require("hbs");

const pageRoutes = require("./routes/index");
const apiRoutes = require("./routes/api");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// Handlebars View Engine Setup
app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "views"));
app.set("view options", { layout: "layouts/main" });

// Register Partials
hbs.registerPartials(path.join(__dirname, "views", "partials"));

// Helpful HBS Helpers
hbs.registerHelper("eq", (a, b) => a === b);
hbs.registerHelper("json", (context) => JSON.stringify(context));

// Routes
app.use("/", pageRoutes);
app.use("/api", apiRoutes);

// Start Server
app.listen(PORT, () => {
  console.log(`Smart Building Dashboard running at http://localhost:${PORT}`);
});
