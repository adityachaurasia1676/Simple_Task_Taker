const express = require("express");
const connectDB = require("./config/db");
const dotenv = require("dotenv");
const path = require("path");

const configPath = path.join(__dirname, "config", "config.env");
const configResult = dotenv.config({ path: configPath });
if (configResult.error && !process.env.MONGO_URI && !process.env.MONGO_URL) {
    throw configResult.error;
}

const app = express();
app.use(express.json());
app.get("/", (req, res) => {
    res.send("Hello")
});

app.use("/students", require("./routes/user"));

async function startServer() {
    await connectDB();
    const port = Number(process.env.PORT || 8000);
    await new Promise((resolve, reject) => {
        const server = app.listen(port, () => {
            console.log(`Server is running on port ${port}`);
            resolve();
        });
        server.once("error", reject);
    });
}

startServer().catch((error) => {
    console.error("Failed to start server:", error);
    process.exitCode = 1;
});