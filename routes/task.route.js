const express = require("express");
const router = express.Router();

const { authMiddleware, ensureVerified } = require("../middlewares/auth.middleware");

const { createTask } = require("../controllers/task.controller");

// Protected by BOTH middlewares
router.post(
    "/create",
    authMiddleware,
    ensureVerified,
    createTask
);

module.exports = router;