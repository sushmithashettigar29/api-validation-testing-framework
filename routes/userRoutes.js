const express = require("express");
const { body, param } = require("express-validator");
const {
  getUser,
  updateUser,
  deleteUser,
} = require("../controllers/userController");

const authMiddleware = require("../middleware/authMiddleware");
const validateRequest = require("../middleware/validationMiddleware");

const router = express.Router();

router.get(
  "/:id",
  authMiddleware,
  [param("id").isEmail().withMessage("Valid email required")],
  validateRequest,
  getUser
);

router.put(
  "/:id",
  authMiddleware,
  [
    param("id").isEmail().withMessage("Valid email required"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters"),
  ],
  validateRequest,
  updateUser
);

router.delete(
  "/:id",
  authMiddleware,
  [param("id").isEmail().withMessage("Valid email required")],
  validateRequest,
  deleteUser
);

module.exports = router;
