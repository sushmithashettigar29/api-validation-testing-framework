const jwt = require("jsonwebtoken");

// Temporary in-memory user store
const users = [];

const register = (req, res) => {
  const { email, password } = req.body;

  const existingUser = users.find((u) => u.email === email);
  if (existingUser) {
    return res.status(400).json({
      success: false,
      message: "User already exists",
    });
  }

  users.push({ email, password });

  res.status(201).json({
    success: true,
    message: "User registered successfully",
  });
};

const login = (req, res) => {
  const { email, password } = req.body;

  const user = users.find((u) => u.email === email && u.password === password);

  if (!user) {
    return res.status(401).json({
      success: false,
      message: "Invalid credentials",
    });
  }

  const token = jwt.sign({ email }, process.env.JWT_SECRET || "secretkey", {
    expiresIn: "1h",
  });

  res.status(200).json({
    success: true,
    token,
  });
};

module.exports = { register, login };
