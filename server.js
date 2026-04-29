const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./db");
require("dotenv").config();
const app = express();

const PORT = process.env.PORT || 5000;
connectDB();

app.use("/user", require("./router"))

app.get("/", (req, res) => { res.send("My Football") });
app.get("/api/training", (req, res) => { res.send("My Node JS") });

app.listen(PORT, () => {
    console.log(`The App is Running in ${PORT}`);
});