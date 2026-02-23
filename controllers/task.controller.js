const Task = require("../models/task.model");

const createTask = async (req, res) => {
    try {
        const userId = req.user.id;
       
        const { title, description, status } = req.body;

        const task = await Task.create({_id:userId},{
            user: userId,
            title,
            description,
            status
        });

        res.status(201).json({
            message: "Task Created Successfully",
            data: task
        });

    } catch (error) {
        res.status(500).json({
            message: "Server Error"
        });
    }
};

module.exports = { createTask };