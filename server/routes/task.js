const router = require("express").Router();
const Task = require("../models/Task");

// create task
router.post("/", async (req,res)=>{
  const task = await Task.create(req.body);
  res.json(task);
});

// get tasks
router.get("/", async (req,res)=>{
  const tasks = await Task.find().populate("assignedTo");
  res.json(tasks);
});

// update task
router.put("/:id", async (req,res)=>{
  const task = await Task.findByIdAndUpdate(req.params.id,req.body,{new:true});
  res.json(task);
});

module.exports = router;