const mongoose = require("mongoose");
const dns = require("node:dns");

const connectDB = async () => {
    if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI is missing. Add it to server/.env.");
    }

    try {
        // Atlas connection strings use DNS SRV records. Use public resolvers
        // when the local router DNS server cannot resolve those records.
        if (process.env.MONGO_URI.startsWith("mongodb+srv://")) {
            dns.setServers(["1.1.1.1", "8.8.8.8"]);
        }

        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 10000,
        });
        console.log("MongoDB connected successfully.");
    } catch (error) {
        const isDnsError = error.name === "MongoAPIError" ||
            error.message.includes("querySrv") ||
            error.message.includes("ENOTFOUND");

        console.error("MongoDB connection failed.");
        console.error(error.message);

        if (isDnsError) {
            console.error(
                "DNS could not resolve the MongoDB Atlas cluster. Check your network/DNS settings and Atlas Network Access."
            );
        }

        throw error;
    }
};

module.exports = connectDB;
