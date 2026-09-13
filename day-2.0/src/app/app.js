import express from 'express';
import noteModel from '../models/note.model.js'


const app = express();

app.use(express.json());


app.post("/notes", async (req,res)=>{
    const {title , discription} = req.body;

    const note = await  noteModel.create({
        title ,
        discription

    })

    return res.status(201).json({
        message : "note created successfully",
        data :{
            note
        }
    })
})

app.get("/notes", async (req,res)=>{
    const notes = await noteModel.find()

    res.status(200).json({
        message : "notes fatched succefully",
        data :{
            notes
        }
    })
})

app.delete("/notes/:id", async (req,res) => {
    await noteModel.findByIdAndDelete(req.params.id)

    res.status(200).json({
        message : "note deleted sucessfully"

    })

})

app.patch("/notes/:id", async (req,res)=>{

    const discription = req.params.discription

    const note = await noteModel.findByIdAndUpdate(req.params.id ,{discription}, {new : true })

    res.status(200).json({
        message:"note updated successfully",
        data :{
            note
        }
    })

})


// app.post('/api/notes',(req,res)=>{

//     const note = {
//         title : req.body.title,
//         discription  : req.body.discription,
//     }

//     notes.push(note)

//     res.status(201).json({
//         message :"note create successfully",
//     })
// })

// app.get('/api/notes', (req, res) => {


//     res.status(200).json({
//         message: "Notes fetched successfully",
//         data: notes
//     });
// });


// app.delete('/api/notes/:index',(req,res)=>{

//     const index = req.params.index

//     notes.splice(Number(index),1)
    
//     res.status(200).json({
//         message :"note deleated succefully "
//     })
// })

// app.patch('/api/notes/:index',(req,res)=>{

//     const index = req.params.index
//     const discription = req.body.discription

//     notes[index].discription = discription

//     res.status(200).json({
//         message: " note updated successfully",
//         notes : notes
//     })

// })





export default app;