import mongoose from "mongoose";

async function connectDB() {
    await mongoose.connect("mongodb+srv://shashank:gXPj0NnpQhIwdcTU@cluster1.rwmar7h.mongodb.net/base_1");
    console.log("hoooo gya connect mogoo bhai se....  ");
}

export default connectDB;

