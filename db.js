const mongoose = require("mongoose");

const dbState = {
    connected: false,
    connecting: false,
    lastError: null,
    lastConnectedAt: null
};

const connectDB = async () => {
    dbState.connecting = true;
    dbState.lastError = "DB connection in progress";
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 10000,
            connectTimeoutMS: 10000
        });
        dbState.connected = true;
        dbState.connecting = false;
        dbState.lastError = null;
        dbState.lastConnectedAt = new Date().toISOString();
        console.log("Mongo DB Connected", conn.connection.host);
        return true;
    } catch (error) {
        dbState.connected = false;
        dbState.connecting = false;
        dbState.lastError = error.message;
        console.error("Mongo DB Connection error", error.message);
        return false;
    }
};

const getDBStatus = () => ({ ...dbState });

module.exports = { connectDB, getDBStatus };