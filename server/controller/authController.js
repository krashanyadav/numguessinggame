const User = require("../model/userModel");
const bcrypt = require("bcryptjs");
const generateToken = require("../helper/tokenHelper");

const register = async (req, res) => {
    try {
        let { name, email, password } = req.body;
        name = typeof name === "string" ? name.trim() : "";
        email = typeof email === "string" ? email.toLowerCase().trim() : "";

        if (!name || !email || typeof password !== "string" || !password) {
            return res.status(400).json({ success: false, message: "Name, email and password are required" });
        }
        if (name.length < 2 || name.length > 60) {
            return res.status(400).json({ success: false, message: "Name must be 2–60 characters" });
        }
        if (password.length < 6) {
            return res.status(400).json({ success: false, message: "Password must be at least 6 characters" });
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({ success: false, message: "Please enter a valid email" });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ success: false, message: "Email already registered" });
        }

        const hashedPassword = await bcrypt.hash(password, 12);
        const user = await User.create({ name, email, password: hashedPassword });
        const token = generateToken(user._id);

        return res.status(201).json({
            success: true,
            message: "Registration successful",
            token,
            user: { id: user._id, name: user.name, email: user.email }
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ success: false, message: "Email already registered" });
        }
        return res.status(500).json({ success: false, message: "Registration failed" });
    }
};

const login = async (req, res) => {
    try {
        const email = typeof req.body.email === "string" ? req.body.email.toLowerCase().trim() : "";
        const password = req.body.password;

        if (!email || typeof password !== "string" || !password) {
            return res.status(400).json({ success: false, message: "Email and password are required" });
        }

        const user = await User.findOne({ email }).select("+password");
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ success: false, message: "Invalid email or password" });
        }

        const token = generateToken(user._id);
        return res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user: { id: user._id, name: user.name, email: user.email }
        });
    } catch (error) {
        return res.status(500).json({ success: false, message: "Login failed" });
    }
};

// JWT is stateless. The client removes its token on logout.
// This endpoint exists so the frontend can use a consistent logout API.
const logout = (req, res) => res.status(200).json({
    success: true,
    message: "Logout request received. Clear the token on the client."
});

module.exports = { register, login, logout };
