const express = require("express");
const Todo = require("../models/Todo");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// --- Add Todo ---
router.post("/add", authMiddleware, async (req, res) => {
  try {
    const { text } = req.body;

    const todo = new Todo({
      text,
      userId: req.user.userId
    });

    await todo.save();
    res.json({ message: "Todo added", todo });
  } catch (error) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

// --- Get Todos ---
router.get("/", authMiddleware, async (req, res) => {
  try {
    const todos = await Todo.find({ userId: req.user.userId });
    res.json(todos);
  } catch (error) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

// --- Update Todo ---
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const todo = await Todo.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.userId },
      req.body,
      { new: true }
    );

    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    res.json({ message: "Todo updated", todo });
  } catch (error) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

// --- Delete Todo ---
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const todo = await Todo.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.userId
    });

    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    res.json({ message: "Todo deleted" });
  } catch (error) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

module.exports = router;
