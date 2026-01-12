const express=require("express");
const { getUser } = require("../service/auth");
const Room = require("../models/room");
const router=express.Router();
const Message = require("../models/msg");

router.post("/create",async(req,res)=>{
    const token=req.cookies?.uid;
    const user=getUser(token);
    if(!user) return res.redirect("/login");
    const roomCode = Math.random().toString(36).substring(2, 8).toUpperCase();
    await Room.create({
        code:roomCode,
        name:`Room-${roomCode}`,
        createdBy:user._id,
        users:[user._id]
    })
    return res.redirect(`/room/${roomCode}`);
})

router.post("/join",async(req,res)=>{
    const token=req.cookies?.uid;
    const user=getUser(token);
    if(!user) return res.redirect("/login");
    const { code } = req.body;
    const room=await Room.findOne({code:code.toUpperCase()});
    if(!room) return res.render("home",{
        error:"Room not found"
    })
    if (!room.users.includes(user._id)) {
        room.users.push(user._id);
        await room.save();
    }

    return res.redirect(`/room/${room.code}`);
})
router.get("/:id",async(req,res)=>{
    const roomId=req.params.id;
    const token=req.cookies?.uid;
    const user=getUser(token);
    if(!user) return res.redirect("/login");

    const room=await Room.findOne({code:roomId});
    if (!room) return res.status(404).send("Room Not Found");

    const messages = await Message.find({ room: room._id })
        .populate("sendBy", "name email")
        .sort({ createdAt: 1 });

    return res.render("room", { user, room, messages });
})
module.exports=router;