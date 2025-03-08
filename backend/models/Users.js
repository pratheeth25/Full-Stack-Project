import mongoose from 'mongoose';
import Trips from './Trips.js';

const userSchema =new mongoose.Schema({

    userName:{
      type:String,
      required: true,
      unique: true,
    },
    profilePic:{
      type:String,
      required:false,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    trip:{
      trips:{
        type:Object,
        ref:Trips,
        required:false,
      },
      date:{
        type:Date,
        required:false
      }
    },
    
    role: {
        type: String,
        required:true,
        default:'user',
      },
    },
    {timestamps:true}

);

export default mongoose.model("Users",userSchema);
