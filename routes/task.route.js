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


//1 Api)task upadte
//2 Api)fetch the task with a preparnce title name (data must send in query) 
