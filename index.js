
const express = require("express");
const app=express();
const port = 3000;
const connectDb = require("./config/db");

const mongoose = require('mongoose');
const authRouter = require("./routes/auth.route");
const taskRouter = require("./routes/task.route");
const bcrypt = require("bcryptjs");
const jwt=require("jsonwebtoken");
require('dotenv').config();

connectDb();

app.use(express.json());

app.use("/api/auth",authRouter);
app.use("/api/auth",taskRouter)

app.get("/" ,(req,res)=>{
    res.send("hellow");
})

app.listen(3000 , () => {
    console.log("Listining on port 3000");
})