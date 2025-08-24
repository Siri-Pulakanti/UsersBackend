const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Import mongoose
const mongoose = require("mongoose");
const User = require("./models/User");
const logger = require("./logger");
const reqCounter = require("./reqCounter");
const adminLogger = require("./adminLogger");
const errorHandler = require("./errorHandler");
const authCheck = require("./authCheck");

// Connect to MongoDB Atlas
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

const app = express();
app.use(express.json());
app.use(cors());
app.use(logger);
app.use(reqCounter);

app.get("/admin", adminLogger, (req, res) => {
  res.end("Hi");
});
app.get("/error", (req, res) => {
  throw new Error("Something went wrong");
});

app.delete("/users/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    res.json({
      msg: "User deleted successfully",
      user: user,
    });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

app.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get("/api/secure", authCheck, (req, res) => {
  res.send("You are Authorized");
});

app.put("/users/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(user);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

app.post("/adduser", async (req, res, next) => {
  try {
    if (!req.body.age) {
      return next(new Error("Age is required"));
    }
    console.log(req.body);
    const user = new User(req.body);
    await user.save();
    res.json(user);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

app.use(errorHandler);

app.listen(process.env.PORT);
