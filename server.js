const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const { connectDB, getDBStatus } = require("./db");
require("dotenv").config();
const app = express();

app.use(cors());
app.use(express.json());
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
    next();
});

const PORT = Number(process.env.PORT) || 5001;
connectDB();

app.use("/user", require("./router"));

app.get("/", (req, res) => {
    res.send("My Football");
});
app.get("/api/training", (req, res) => {
    res.send("My Node JS");
});

app.get("/health", (req, res) => {
    const db = getDBStatus();
    res.status(db.connected ? 200 : 503).json({
        status: db.connected ? "ok" : "degraded",
        port: PORT,
        db,
        uptimeSeconds: Math.floor(process.uptime())
    });
});

app.use((req, res, next) => {
    const error = new Error(`Route not found: ${req.method} ${req.originalUrl}`);
    error.status = 404;
    next(error);
});

app.use((err, req, res, next) => {
    console.error("Express error handler:", err);
    res.status(err.status || 500).json({
        status: "error",
        message: err.message || "Internal Server Error"
    });
});

const server = app.listen(PORT, () => {
    console.log(`The App is Running in ${PORT}`);
});

server.on("error", (error) => {
    if (error.code === "EADDRINUSE") {
        console.error(`Port ${PORT} is already in use on this machine.`);
    }
    console.error("Server startup error:", error);
});

process.on("unhandledRejection", (reason) => {
    console.error("Unhandled Rejection:", reason);
});

process.on("uncaughtException", (error) => {
    console.error("Uncaught Exception:", error);
    process.exit(1);
});