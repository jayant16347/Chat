const express = require('express');
const app = express();
const http=require("http");
const path = require("path");  
const userRoute=require("./routes/user");
const staticRoute=require("./routes/static");
const roomRoute=require("./routes/room");
const cookieParser = require("cookie-parser");
const Message=require("./models/msg");
const {Server}=require("socket.io");
const server=http.createServer(app);

const mongoose = require("mongoose");
const PORT = process.env.PORT || 9000;
const MONGO_URI = process.env.Mongo_URI || "mongodb://127.0.0.1:27017/chat";

mongoose.connect(MONGO_URI)
  .then(() => console.log("MongoDB Connected ✔"))
  .catch(err => console.log("MongoDB Connection Error ❌:", err));
const io=new Server(server);
//Socket.io
io.on("connection",(socket)=>{
    socket.on("join-room", (roomId) => {
        socket.join(roomId);
        console.log(`Socket ${socket.id} joined room ${roomId}`);
    });
    socket.on("room-message",async(message)=>{
        const{content,userId,roomId}=message;
        if(!content||!userId||!roomId) return;

        const saveMsg=await Message.create({
            content,
            sendBy:userId,
            room:roomId
        })
        const populatedMsg = await saveMsg.populate("sendBy", "name email");
        io.to(roomId).emit("message",{
            content: populatedMsg.content,
            sendBy: {
                _id: populatedMsg.sendBy._id.toString(),
                name: populatedMsg.sendBy.name,
                email: populatedMsg.sendBy.email
            },
            createdAt: populatedMsg.createdAt
        });
     })
})
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));


app.use("/user",userRoute);
app.use("/room",roomRoute);
app.use("/",staticRoute);
server.listen(PORT,()=>console.log("Server started at port 9000"));