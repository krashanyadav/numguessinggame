const User = require("../model/userModel");
const bcrypt = require("bcryptjs");

const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.userId).select("-password");
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }
        return res.status(200).json({ success: true, user });
    } catch (error) {
        return res.status(500).json({ success: false, message: "Could not load profile" });
    }
};

const updateProfile = async (req, res) => {
    try {
        const { name, email, password, currentPassword } = req.body;
        const user = await User.findById(req.userId).select("+password");

        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        if (name !== undefined) {
            if (typeof name !== "string" || name.trim().length < 2 || name.trim().length > 60) {
                return res.status(400).json({ success: false, message: "Name must be 2–60 characters" });
            }
            user.name = name.trim();
        }

        if (email !== undefined) {
            if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
                return res.status(400).json({ success: false, message: "Please enter a valid email" });
            }
            const normalizedEmail = email.toLowerCase().trim();
            const existing = await User.findOne({ email: normalizedEmail, _id: { $ne: req.userId } });
            if (existing) {
                return res.status(409).json({ success: false, message: "Email already in use" });
            }
            user.email = normalizedEmail;
        }

        if (password) {
            if (typeof password !== "string" || password.length < 6) {
                return res.status(400).json({ success: false, message: "New password must be at least 6 characters" });
            }
            if (typeof currentPassword !== "string" || !(await bcrypt.compare(currentPassword, user.password))) {
                return res.status(400).json({ success: false, message: "Enter your correct current password to change it" });
            }
            user.password = await bcrypt.hash(password, 12);
        }

        await user.save();
        return res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            user: { id: user._id, name: user.name, email: user.email }
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ success: false, message: "Email already in use" });
        }
        return res.status(500).json({ success: false, message: "Profile update failed" });
    }
};

module.exports = { getProfile, updateProfile };
