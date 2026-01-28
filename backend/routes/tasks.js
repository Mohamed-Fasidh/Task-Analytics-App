const router = require("express").Router();
const Task = require("../models/Task");
const auth = require("../middleware/auth");

/**
 * Create task
 */
router.post("/", auth, async (req, res) => {
  try {
    const task = await Task.create({
      title: req.body.title,
      description: req.body.description,
      priority: req.body.priority,
      status: req.body.status,
      dueDate: req.body.dueDate,
      userId: req.user.id,
    });

    res.status(201).json(task);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

/**
 * Get all tasks
 */
router.get("/", auth, async (req, res) => {
  const { status, priority, search, sortBy } = req.query;

  let query = { userId: req.user.id };

  if (status) query.status = status;
  if (priority) query.priority = priority;
  if (search) query.title = { $regex: search, $options: "i" };

  let tasks = Task.find(query);

  if (sortBy === "dueDate") tasks = tasks.sort({ dueDate: 1 });
  if (sortBy === "priority") tasks = tasks.sort({ priority: 1 });
  if (sortBy === "createdAt") tasks = tasks.sort({ createdAt: -1 });

  res.json(await tasks);
});

/**
 * ✅ Update task
 */
router.put("/:id", auth, async (req, res) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      req.body,
      { new: true }
    );

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json(task);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

/**
 * ✅ Delete task
 */
router.delete("/:id", auth, async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({ message: "Task deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
