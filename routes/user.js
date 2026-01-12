const express=require("express");
const User=require("../models/user");
const { setUser } = require("../service/auth");
const router=express.Router();
router.post("/signup",async(req,res)=>{
    const { name, email, password } = req.body;

  // 1. Check if user already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.render("signup", {
      error: "Email already registered. Please login."
    });
  }

  // 2. Create user
  await User.create({ name, email, password });

  // 3. Redirect to login instead of home
  return res.redirect("/login");
});
router.post("/login",async(req,res)=>{
    const { email, password } = req.body;

  try {
    const user = await User.matchPassword(email, password);

    const token = setUser(user);
    res.cookie("uid", token);

    return res.redirect("/");
  } catch (err) {
    return res.render("login", { error: err.message });
  }
});
router
module.exports=router;