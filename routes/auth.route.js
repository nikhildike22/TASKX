const express = require("express");
const router = express.Router();
const {registerUser,loginUser,deleteUser,getProfile,sendOtp,verifyOtp,createTask} = require("../controllers/auth.controller");
const authMiddleware = require("../middlewares/auth.middlewear");


router.post("/login",loginUser);

router.post("/register",registerUser);

router.delete("/delete",authMiddleware,deleteUser);

router.get("/getUser",authMiddleware,getProfile);

router.post("/otp",sendOtp);

router.post("/verify",verifyOtp);

router.post("/create",authMiddleware,createTask);

module.exports = router;

