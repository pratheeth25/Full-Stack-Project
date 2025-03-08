import mongoose from "mongoose";
import Trips from "./Trips";
import Users from "./Users";

const buySchema = new mongoose.Schema(
{
    name:{
        type:mongoose.Schema.Types.ObjectId,
        ref:Trips
    },
    users:{
        type:mongoose.Schema.Types.ObjectId,
        ref:Users
    }
    
}
);
export default mongoose.model("Buy",buySchema);