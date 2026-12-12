
const express = require("express");
const client = require("prom-client");

const app = express();
const PORT = 3000;

// Collect application metrics
const register = new client.Registry();

client.collectDefaultMetrics({ register });

// Application status
let isHealthy = true;

// Home route
app.get("/", (req, res) => {
    res.send("Smart Self-Healing Application is Running!");
});

// Health check route
app.get("/health", (req, res) => {
    if (isHealthy) {
        res.status(200).json({
            status: "Healthy",
            message: "Application is working properly"
        });
    } else {
        res.status(500).json({
            status: "Unhealthy"
        });
    }
});

// Simulate application failure
app.get("/crash", (req, res) => {
    console.log("Simulating application crash...");
    process.exit(1);
});

// Prometheus metrics
app.get("/metrics", async (req, res) => {
    res.set("Content-Type", register.contentType);
    res.end(await register.metrics());
});

// Start server
app.listen(PORT, () => {
    console.log(`Application running on port ${PORT}`);
});
