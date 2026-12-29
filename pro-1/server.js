const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();
const port = Number(process.env.PORT) || 3000;

const taskSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
            minlength: 1,
            maxlength: 200
        },
        completed: {
            type: Boolean,
            default: false
        }
    },
    { timestamps: true }
);

const Task = mongoose.model("Task", taskSchema);

async function addTask(title) {
    return Task.create({ title: title.trim() });
}

async function removeTask(id) {
    return Task.findByIdAndDelete(id);
}

app.use(express.json());

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/style.css", (req, res) => {
    res.sendFile(path.join(__dirname, "style.css"));
});

app.get("/script.js", (req, res) => {
    res.sendFile(path.join(__dirname, "script.js"));
});

app.get("/api/tasks", async (req, res) => {
    const tasks = await Task.find().sort({ createdAt: -1 }).lean();
    res.json(tasks);
});

app.post("/api/tasks", async (req, res) => {
    const title = req.body && req.body.title;
    if (typeof title !== "string" || !title.trim() || title.trim().length > 200) {
        return res.status(400).json({ error: "Task title must be 1-200 characters." });
    }

    const task = await addTask(title);
    res.status(201).json(task);
});

app.patch("/api/tasks/:id", async (req, res) => {
    if (!mongoose.isObjectIdOrHexString(req.params.id)) {
        return res.status(400).json({ error: "Invalid task ID." });
    }

    const body = req.body;
    if (!body || typeof body !== "object" || Array.isArray(body)) {
        return res.status(400).json({ error: "Provide task fields to update." });
    }

    const updates = {};
    if (Object.hasOwn(body, "title")) {
        if (typeof body.title !== "string" || !body.title.trim() || body.title.trim().length > 200) {
            return res.status(400).json({ error: "Task title must be 1-200 characters." });
        }
        updates.title = body.title.trim();
    }

    if (Object.hasOwn(body, "completed")) {
        if (typeof body.completed !== "boolean") {
            return res.status(400).json({ error: "Completed must be true or false." });
        }
        updates.completed = body.completed;
    }

    if (Object.keys(updates).length === 0) {
        return res.status(400).json({ error: "Provide a title or completed value to update." });
    }

    const task = await Task.findByIdAndUpdate(
        req.params.id,
        { $set: updates },
        { new: true, runValidators: true }
    ).lean();

    if (!task) {
        return res.status(404).json({ error: "Task not found." });
    }

    res.json(task);
});

app.delete("/api/tasks/:id", async (req, res) => {
    if (!mongoose.isObjectIdOrHexString(req.params.id)) {
        return res.status(400).json({ error: "Invalid task ID." });
    }

    const task = await removeTask(req.params.id);
    if (!task) {
        return res.status(404).json({ error: "Task not found." });
    }

    res.status(204).end();
});

app.use("/api", (req, res) => {
    res.status(404).json({ error: "API endpoint not found." });
});

app.use((error, req, res, next) => {
    console.error(error);
    if (error.type === "entity.parse.failed") {
        return res.status(400).json({ error: "Request body must contain valid JSON." });
    }
    if (error.name === "ValidationError" || error.name === "CastError") {
        return res.status(400).json({ error: "Invalid task data." });
    }
    res.status(500).json({ error: "An unexpected server error occurred." });
});

async function startServer() {
    const mongoUri = process.env.MONGODB_URI;
    if (!mongoUri) {
        throw new Error("Set MONGODB_URI in your environment before starting the server.");
    }

    await mongoose.connect(mongoUri);
    console.log("Connected to MongoDB.");
    app.listen(port, () => {
        console.log(`Task app running at http://localhost:${port}`);
    });
}

startServer().catch((error) => {
    console.error(`Could not start the app: ${error.message}`);
    process.exitCode = 1;
});