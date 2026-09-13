import mongoose from "mongoose";

const mogooseSchema = new mongoose.Schema({
    title : String,
    description : String,
});

const noteModel = mongoose.model("note", mogooseSchema);

module.exports = noteModel;