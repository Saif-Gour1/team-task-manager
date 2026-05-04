const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// signup
router.post("/signup", async (req,res)=>{
  const {name,email,password,role} = req.body;

  const exist = await User.findOne({email});
  if(exist) return res.status(400).send("User exists");

  const hash = await bcrypt.hash(password,10);
  const user = await User.create({name,email,password:hash,role});

  res.json(user);
});

// login
router.post("/login", async (req,res)=>{
  const user = await User.findOne({email:req.body.email});
  if(!user) return res.status(400).send("User not found");

  const ok = await bcrypt.compare(req.body.password,user.password);
  if(!ok) return res.status(400).send("Wrong password");

  const token = jwt.sign({id:user._id,role:user.role},"secret");

  res.json({token,user});
});

// get users
router.get("/users", async (req,res)=>{
  const users = await User.find();
  res.json(users);
});

module.exports = router;