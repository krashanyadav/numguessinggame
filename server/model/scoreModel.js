const mongoose = require("mongoose");

const scoreSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true
    },
    attempts: {
        type: Number,
        required: true,
        min: 1,
        max: 10
    },
    result: {
        type: String,
        enum: ["won", "lost"],
        required: true
    },
    score: {
        type: Number,
        required: true,
        min: 0
    }
}, { timestamps: true });

module.exports = mongoose.model("Score", scoreSchema);
