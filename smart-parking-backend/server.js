const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");
const fs = require("fs");
const { spawnSync } = require("child_process");
const predictionRoutes = require("./routes/predictionRoutes");

dotenv.config();

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

app.set("io", io);
app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ message: "Smart Parking API running" });
});

app.use("/api/prediction", predictionRoutes);

io.on("connection", (socket) => {
  socket.emit("predictionUpdate", {
    type: "info",
    message: "Connected to real-time smart parking stream",
    timestamp: new Date().toISOString(),
  });
});

const PORT = process.env.PORT || 5000;
const mongoUri = process.env.MONGODB_URI || "";
const pythonCmd = process.env.PYTHON_CMD || (process.platform === "win32" ? "py" : "python");

const runStartupChecks = () => {
  const mlDir = path.join(__dirname, "ml-model");
  const requiredFiles = ["predict.py", "saved_cnn_model.h5", "scaler.pkl", "label_encoders.pkl"];
  const missingFiles = requiredFiles.filter((file) => !fs.existsSync(path.join(mlDir, file)));

  if (missingFiles.length) {
    console.warn("Startup check warning: missing ML files:", missingFiles.join(", "));
  } else {
    console.log("Startup check: all ML artifacts found.");
  }

  const pyVersion = spawnSync(pythonCmd, ["--version"], { encoding: "utf-8" });
  if (pyVersion.status !== 0) {
    console.warn("Startup check warning: Python runtime not available on PATH.");
    return;
  }
  console.log(`Startup check: ${pyVersion.stdout || pyVersion.stderr}`.trim());

  const depCheck = spawnSync(
    pythonCmd,
    ["-c", "import numpy, joblib; print('Python deps OK')"],
    { encoding: "utf-8" }
  );
  if (depCheck.status !== 0) {
    console.warn("Startup check warning: install Python deps with pip install -r requirements.txt");
  } else {
    console.log(depCheck.stdout.trim());
  }
};

if (mongoUri) {
  mongoose
    .connect(mongoUri)
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.error("MongoDB connection error:", err.message));
} else {
  console.log("MONGODB_URI not set, running without DB connection.");
}

server.listen(PORT, () => {
  runStartupChecks();
  console.log(`Server running on http://localhost:${PORT}`);
});
