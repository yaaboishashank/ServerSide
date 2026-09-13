import app from './src/app/app.js'
import connectDB from './src/config/db.js'

await connectDB()

app.listen(6001,()=>{
    console.log("server is running on port 6001.....");
})

