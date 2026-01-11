const express = require("express");
const app = express();

const errorHandler = require("./middleware/errorHandler");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({ message: "API Validation Framework running" });
});

app.use("/auth", authRoutes);
app.use("/users", userRoutes);

// Error handler
app.use(errorHandler);

module.exports = app;
