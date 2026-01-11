const express = require("express");
const app = express();

const errorHandler = require("./middleware/errorHandler");

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({ message: "API Validation Framework running" });
});

// Error handler (must be last)
app.use(errorHandler);

module.exports = app;
