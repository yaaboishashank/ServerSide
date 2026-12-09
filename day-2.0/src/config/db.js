import "dotenv/config";
import mongoose from "mongoose";

async function connectDB(){

    await mongoose.connect(process.env.MONGODB_URI)

    console.log("connected to mongoDB... ")
}

export default connectDB
