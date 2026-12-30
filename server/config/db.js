const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        const uri = process.env.MONGO_URI;

        // Check MongoDB URI
        console.log("Mongo URI Exists:", !!uri);

        if (!uri) {
            throw new Error("MONGO_URI is missing in .env file");
        }

        // Check URI format
        if (!uri.startsWith("mongodb+srv://")) {
            throw new Error("Invalid MongoDB URI format");
        }

        // Extract hostname safely without printing password
        const parsedUrl = new URL(uri);

        console.log("Mongo Host:", parsedUrl.hostname);

        if (!parsedUrl.hostname) {
            throw new Error("MongoDB hostname is missing");
        }

        // Connect MongoDB
        await mongoose.connect(uri);

        console.log("MongoDB Connected Successfully");

    } catch (error) {
        console.error("MongoDB Connection Failed:", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;