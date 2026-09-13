import express from 'express'

const app = express();
app.use(express.json());

let notes= []

app.post('/notes',(req,res)=>{
    const note = req.body.note;
    notes.push(note);
    res.status(201).send({
        message: 'Note added successfully'
    });
});


app.get("/notes",(req,res)=>{
    res.status(200).send({
        notes: notes
    })
})

app.delete("/notes/:index",(req,res)=>{

    const index = req.params.index; 
    const deletedNote = notes[index];
    notes.splice(index,1);


    res.status(200).send({
        message: 'Note deleted successfully',
        note: deletedNote
    })

 })

app.patch("/notes/:index",(req,res)=>{
    const index = req.params.index;
    const updatedNote = req.body.note;
    notes[index] = updatedNote;


    res.status(200).send({
        message: 'Note updated successfully',   
        note: notes[index]
    })
}
)   

export default app;