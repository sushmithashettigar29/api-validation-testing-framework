const express = require("express");
const app = express();

const errorHandler = require("./middleware/errorHandler");
const authRoutes = require("./routes/authRoutes");

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({ message: "API Validation Framework running" });
});

app.use("/auth", authRoutes);

// Error handler
app.use(errorHandler);

module.exports = app;
