require("dotenv").config();
console.log("MONGO_URI:",
  process.env.MONGO_URI);

const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// ===== MongoDB =====
mongoose.connect("mongodb+srv://rituyadav11:rituy1109@cluster0.b19uzwj.mongodb.net/studentTaskDB?retryWrites=true&w=majority")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// ===== Schema =====
const TaskSchema = new mongoose.Schema({
  task: String,
  deadline: String,
  priority: String,
  completed: { type: Boolean, default: false }
});

const Task = mongoose.model("Task", TaskSchema);

// ===== ROUTES (ORDER IS IMPORTANT) =====

// GET
app.get("/tasks", async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

// POST
app.post("/tasks", async (req, res) => {
  const task = new Task(req.body);
  await task.save();
  res.json(task);
});

// DELETE
app.delete("/tasks/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "deleted" });
});

// PUT (TOGGLE DONE)
app.put("/tasks/:id", async (req, res) => {
  console.log("🔥 NEW PUT RUNNING");

  const task = await Task.findById(req.params.id);
  task.completed = !task.completed;
  await task.save();

  res.status(200).json(task);
});
// ===== START SERVER LAST =====
app.listen(5000, () => {
  console.log("Server running on port 5000");
});