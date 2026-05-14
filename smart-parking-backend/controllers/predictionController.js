const path = require("path");
const { spawn } = require("child_process");
const PredictionHistory = require("../models/PredictionHistory");

const runPrediction = (req, res) => {
  const features = req.body?.features;

  if (!Array.isArray(features) || features.length === 0) {
    return res.status(400).json({
      success: false,
      message: "features must be a non-empty numeric array",
    });
  }

  const pyPath = path.join(__dirname, "..", "ml-model", "predict.py");
  const pythonCmd = process.env.PYTHON_CMD || (process.platform === "win32" ? "py" : "python");
  const python = spawn(pythonCmd, [pyPath], {
    cwd: path.join(__dirname, "..", "ml-model"),
  });

  let result = "";
  let errorOutput = "";

  python.stdin.write(JSON.stringify({ features }));
  python.stdin.end();

  python.stdout.on("data", (data) => {
    result += data.toString();
  });

  python.stderr.on("data", (data) => {
    errorOutput += data.toString();
  });

  python.on("error", (err) => {
    return res.status(500).json({
      success: false,
      message: "Failed to start Python process",
      error: err.message,
    });
  });

  python.on("close", async (code) => {
    if (code !== 0) {
      return res.status(500).json({
        success: false,
        message: "Python prediction failed",
        error: errorOutput || `Process exited with ${code}`,
      });
    }

    try {
      const parsed = JSON.parse(result);
      try {
        await PredictionHistory.create({
          features,
          prediction: parsed.prediction,
          confidence: parsed.confidence,
        });
      } catch (dbError) {
        // Do not fail prediction response if history persistence is temporarily unavailable.
        console.error("Prediction history save failed:", dbError.message);
      }

      const io = req.app.get("io");
      io.emit("predictionUpdate", parsed);
      io.emit("systemAlert", {
        type: parsed.prediction === "Occupied" ? "warning" : "success",
        message: parsed.prediction === "Occupied" ? "Zone A almost full" : "New parking slot available",
        timestamp: new Date().toISOString(),
      });
      return res.json(parsed);
    } catch (_err) {
      return res.status(500).json({
        success: false,
        message: "Invalid response from Python model",
        raw: result,
      });
    }
  });
};

const getPredictionHistory = async (_req, res) => {
  try {
    const history = await PredictionHistory.find().sort({ createdAt: -1 }).limit(50).lean();
    return res.json({ success: true, history });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to load prediction history",
      error: error.message,
    });
  }
};

module.exports = { runPrediction, getPredictionHistory };
