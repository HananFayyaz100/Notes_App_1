const User = require("../models/User.js");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken")
exports.registerUser = async (req, res) => {
    const {name, email, password} = req.body;
    const exist = await User.findOne({email});
    if (exist) return res.status(400).json({message: "email already register"});
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({
        name,
        email,
        password: hashed
    })
    const token = jwt.sign({userId: user._id}, process.env.JWT_SECRET);
    res.json({
        user,
        token
    })
}
exports.loginUser = async(req, res) => {
    const {email, password} = req.body;
    const user = await User.findOne({email});
    if (!user) return res.status(400).json({message: "user not found"});
    const compare = await bcrypt.compare(password, user.password);
    if (!compare) return res.status(400).json({message: "Invaid credentials"});
    const token = jwt.sign({userId: user._id}, process.env.JWT_SECRET);
    res.json({
        user,
        token
    })
}