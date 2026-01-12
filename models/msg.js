const mongoose=require("mongoose");
const msgSchema=new mongoose.Schema({
    content:{
        type:String,
        required:true
    },
    sendBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:true
    },
    room:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"room",
        required:true
    }
},{timestamps:true});

const Msg=mongoose.model("msg",msgSchema);
module.exports=Msg;