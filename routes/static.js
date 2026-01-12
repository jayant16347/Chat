const express = require("express");
const router = express.Router();
const { getUser } = require("../service/auth");
const Message=require("../models/msg");
router.get("/", (req, res) => {
    const token = req.cookies?.uid;
    const user = getUser(token);
    if (!user) return res.redirect("/login");
    return res.render("home");
});
router.get("/login", (req, res) => {
    const token = req.cookies?.uid;
    const user = getUser(token);
    if (user) return res.redirect("/");
    return res.render("login");
});

router.get("/signup", (req, res) => {
    const token = req.cookies?.uid;
    const user = getUser(token);
    if (user) return res.redirect("/");
    return res.render("signup");
});

module.exports = router;
