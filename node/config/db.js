const { default: mongoose } = require("mongoose");

async function connectDB() {
    const mongoUri = process.env.MONGO_URI || process.env.MONGO_URL;
    if (!mongoUri) {
        throw new Error("Set MONGO_URI or MONGO_URL in config/config.env.");
    }

    await mongoose.connect(mongoUri);
    console.log("Mongo is connected");
}

module.exports = connectDB;