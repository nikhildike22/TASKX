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


//add new route profile dashboard in tahat i  can change password user
//  name using single route and upload profile in schema all can update
//  using that single api middlewe and ensure verified 
// use cludenary to upload profile image 
// claudanry config in utils

module.exports = router;

