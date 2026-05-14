const express = require("express");
const { runPrediction, getPredictionHistory } = require("../controllers/predictionController");

const router = express.Router();

router.post("/run", runPrediction);
router.get("/history", getPredictionHistory);

module.exports = router;
