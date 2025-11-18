import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import {connectDB} from './config/db.js'
import  connectCloudinary from './config/cloudinary.js'
import adminRouter from './routes/adminRoute.js'
import doctorRouter from './routes/doctorRoute.js'
import userRouter from './routes/userRoute.js'
const app = express()

const PORT = process.env.PORT || 3000;

await connectDB()
await connectCloudinary()

const allowedOrigin = ['http://localhost:5173','http://localhost:5174']
//middleware
app.use(express.json())
app.use(cors({
    origin:allowedOrigin
}))

//api endpoints
app.use('/api/admin',adminRouter)
app.use('/api/doctor',doctorRouter)
app.use('/api/user',userRouter)
app.get('/',(req,res)=>{
    res.send('Hello ,Express')
})

app.listen(PORT,()=>{
    console.log(`Server is running at http://localhost:${PORT}`)
})