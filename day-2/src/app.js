import express from "express";
import connectDB from "./db/db.js";

const app = express();


await connectDB();

app.listen(3000,()=>{
    console.log("server is running on port 3000")
})
