import mongoose from "mongoose";

const tripsSchema= new mongoose.Schema(
{
    name:{
        type:String,
        required:true,
        unique:true,
    },
    state:{
        type:String,
        required:true,
    },
    city:{
     type:String,
     required:false,
    },
    image:{
       type:String,
       required:false,
    },
    price: {
        type: Number,
        required: true,
      },
    days:{
      type:Number,
      required:true,
    },
    description: {
        type: String,
        required: true,
      },
    },
    {timestamps:true}
);

export default mongoose.model("Trips", tripsSchema);