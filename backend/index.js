const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const authRoutes = require("./routes/authRoutes");
const todoRoutes = require("./routes/todoRoutes");

require("dotenv").config();


const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/todos", todoRoutes);


// --- Basic route -------
app.get("/", (req, res) => {
  res.send("Backend is running...");
});

// --- Connect MongoDB -----
mongoose
  .connect("mongodb://127.0.0.1:27017/mern_todo")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// --- Start Server ---
app.listen(5000, () => {
  console.log("Server started at port 5000");
});
