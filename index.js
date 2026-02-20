const express = require("express");
const app=express();
const port = 3000;
const connectDb = require("./config/db");
const mongoose = require('mongoose');
const authRouter = require("./routes/auth.route");
require('dotenv').config();

connectDb();

app.use(express.json());

app.use("/api/auth",authRouter);

app.get("/" ,(req,res)=>{
    res.send("hellow");
})

app.listen(3000 , () => {
    console.log("Listining on port 3000");
})