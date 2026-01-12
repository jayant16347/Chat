const mongoose=require("mongoose");
const roomSchema=new mongoose.Schema({
    code:{
        type:String,
        required:true,
        unique:true
    },
    name:{
        type:String,
    },
    users: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user"
    }
    ],
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:true
    }
},{timestamps:true});

const Room=mongoose.model("room",roomSchema);
module.exports=Room;