const express = require("express");
const router = express.Router();
const {registerUser,loginUser,deleteUser,getProfile} = require("../controllers/auth.controller");
const authMiddleware = require("../middlewares/auth.middlewear");


router.post("/login",loginUser);

router.post("/register",registerUser);

router.delete("/delete",authMiddleware,deleteUser);

router.get("/getUser",authMiddleware,getProfile);

module.exports = router;

