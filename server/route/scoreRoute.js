const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const { saveScore, getScoreHistory, getScoreSummary } = require("../controller/scoreController");

router.post("/save", authMiddleware, saveScore);
router.get("/history", authMiddleware, getScoreHistory);
router.get("/summary", authMiddleware, getScoreSummary);

module.exports = router;
