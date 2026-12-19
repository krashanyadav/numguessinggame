require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

app.use(cors({
    origin: process.env.CLIENT_URL || "https://numguessinggame-client.vercel.app",
    credentials:true
}));
app.use(express.json({ limit: "10kb" }));

app.get("/api/health", (req, res) => {
    res.status(200).json({ success: true, message: "NumGuessing API is running" });

});


app.use("/api/auth", require("./route/authRoute"));
app.use("/api/user", require("./route/userRoute"));
app.use("/api/score", require("./route/scoreRoute"));

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
