import mongoose from 'mongoose'

const noteSchema = new mongoose.Schema({
    
    title  :{
        type : String,
        required : true ,
        maxlength : 100,
        minlength : 3 
    },
    discription :{
        type :String,
        required :true
    }
})

const nodeModel = mongoose.model("notes",noteSchema)

export default nodeModel

