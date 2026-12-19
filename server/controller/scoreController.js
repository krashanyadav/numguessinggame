const Score = require("../model/scoreModel");

const saveScore = async (req, res) => {
    try {
        const { attempts, result } = req.body;

        if (!Number.isInteger(attempts) || attempts < 1 || attempts > 10 ||
            !["won", "lost"].includes(result)) {
            return res.status(400).json({ success: false, message: "Invalid game result" });
        }

        const score = result === "won" ? 100 - (attempts - 1) * 10 : 0;
        const newScore = await Score.create({
            userId: req.userId,
            attempts,
            result,
            score
        });

        return res.status(201).json({
            success: true,
            message: "Game score saved",
            data: newScore
        });
    } catch (error) {
        return res.status(500).json({ success: false, message: "Could not save score" });
    }
};

const getScoreHistory = async (req, res) => {
    try {
        const history = await Score.find({ userId: req.userId }).sort({ createdAt: -1 }).limit(100);
        return res.status(200).json({
            success: true,
            totalGames: history.length,
            history
        });
    } catch (error) {
        return res.status(500).json({ success: false, message: "Could not load game history" });
    }
};

const getScoreSummary = async (req, res) => {
    try {
        const totalGames = await Score.countDocuments({ userId: req.userId });
        const wins = await Score.countDocuments({ userId: req.userId, result: "won" });
        const best = await Score.findOne({ userId: req.userId, result: "won" }).sort({ score: -1 });

        const totals = await Score.aggregate([
            { $match: { userId: require("mongoose").Types.ObjectId.createFromHexString(req.userId) } },
            { $group: { _id: null, total: { $sum: "$score" } } }
        ]);

        return res.status(200).json({
            success: true,
            summary: {
                totalGames,
                wins,
                losses: totalGames - wins,
                bestScore: best ? best.score : 0,
                totalScore: totals[0] ? totals[0].total : 0
            }
        });
    } catch (error) {
        return res.status(500).json({ success: false, message: "Could not load score summary" });
    }
};

module.exports = { saveScore, getScoreHistory, getScoreSummary };
