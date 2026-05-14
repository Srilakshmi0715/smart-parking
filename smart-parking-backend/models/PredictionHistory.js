const mongoose = require("mongoose");

const predictionHistorySchema = new mongoose.Schema(
  {
    features: {
      type: [Number],
      required: true,
    },
    prediction: {
      type: String,
      enum: ["Occupied", "Vacant"],
      required: true,
    },
    confidence: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    source: {
      type: String,
      default: "cnn",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("PredictionHistory", predictionHistorySchema);
