import express  from "express"
import cors from 'cors'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import cookieParser from "cookie-parser"
import tripsRoute from './Routes/tripsRoute.js'
import exRoute from './Routes/exRoute.js'
import userRoute from './Routes/userRoute.js'
import authRoute from './Routes/authRoute.js'
dotenv.config()
const app=express()
const corsOptions = {
   origin: true,
   credentials: true
}


const port = 8000

mongoose.set("strictQuery", false)
const connect = async() => {
   try {
      await mongoose.connect(process.env.MONGO);
      console.log('MongoDB connected successfully')
   } catch (error) {
      console.log('MongoDB failed to connect',error)
   }
}


app.use(express.json());
app.use(express.urlencoded({ extended: true}))
app.use(cors(corsOptions))
app.use(cookieParser())

app.use('/Trips',tripsRoute)
app.use('/user',userRoute)
app.use('/authen',authRoute)
app.use('/Explore',exRoute)


 const startServer = async () => {
     await connect();
 app.listen(port, () => {
     console.log("Server listening on port:", port);
  });
 }; 
 startServer();