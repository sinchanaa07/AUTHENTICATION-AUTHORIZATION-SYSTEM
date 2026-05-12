const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();


// REGISTER
router.post("/register", async (req, res) => {

  try {

    const { name, email, password, role } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "Email already exists"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role
    });

    res.status(201).json({
      message: "User registered successfully",
      user
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });
  }
});


// LOGIN
router.post("/login", async (req, res) => {

  try {

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "Invalid credentials"
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid credentials"
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d"
      }
    );

    res.json({
      token
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });
  }
});


// ADMIN ROUTE
router.get(
  "/users",
  authMiddleware,
  roleMiddleware("admin"),

  async (req, res) => {

    const users = await User.find();

    res.json(users);
  }
);


// STUDENT PROFILE
router.get(
  "/profile",
  authMiddleware,

  async (req, res) => {

    const user = await User.findById(req.user.id).select("-password");

    res.json(user);
  }
);


// UPDATE PROFILE
router.put(
  "/profile",
  authMiddleware,

  async (req, res) => {

    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      req.body,
      { new: true }
    );

    res.json(updatedUser);
  }
);


// DELETE USER
router.delete(
  "/users/:id",
  authMiddleware,
  roleMiddleware("admin"),

  async (req, res) => {

    await User.findByIdAndDelete(req.params.id);

    res.json({
      message: "User deleted"
    });
  }
);

module.exports = router;