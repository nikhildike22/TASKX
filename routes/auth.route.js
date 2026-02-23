const express = require("express");
const router = express.Router();
const authController = require("../controllers/auth.controller");
const { authMiddleware } = require("../middlewares/auth.middleware");


router.post("/login",authController.loginUser);

router.post("/register",authController.registerUser);

router.delete("/delete",authMiddleware,authController.deleteUser);

router.get("/getUser",authMiddleware,authController.getProfile);

router.post("/otp",authController.sendOtp);

router.post("/verify",authController.verifyOtp);


module.exports = router;

