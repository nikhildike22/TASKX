const jwt = require("jsonwebtoken");
const User = require("../models/auth.model")

const authMiddleware = (req, res, next) => {
    try {
        const authHeader = req.header("Authorization");

        if (!authHeader) {
            return res.status(401).json({
                message: "Access Denied, No Token Provided"
            });
        }

        const token = authHeader.startsWith("Bearer ")
            ? authHeader.split(" ")[1]
            : authHeader;

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;

        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or Expired Token"
        });
    }
};


const ensureVerified = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        if (!user.isVerified) {
            return res.status(403).json({
                message: "Please verify your account before creating tasks"
            });
        }

        next();

    } catch (error) {
        res.status(500).json({
            message: "Ensure Verify error Middleware"
        });
    }
};


module.exports = {authMiddleware,ensureVerified};