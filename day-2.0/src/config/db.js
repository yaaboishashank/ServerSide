import mongoose from "mongoose";

async function connectDB(){

    await mongoose.connect("mongodb+srv://yaaboishashank:ZOovtLrjsHst0Thb@cluster0.xgbs7tm.mongodb.net/halley")

    console.log("connected to mongoDB... ")
}

export default connectDB