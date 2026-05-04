const router = require("express").Router();
const Project = require("../models/Project");

// create project
router.post("/", async (req,res)=>{
  const project = await Project.create(req.body);
  res.json(project);
});

// get projects
router.get("/", async (req,res)=>{
  const projects = await Project.find().populate("members");
  res.json(projects);
});

module.exports = router;