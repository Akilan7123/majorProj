const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Helper to create a JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE });
};

// REGISTER: POST /api/auth/register
const registerUser = async (req, res) => {
  const { name, email, password } = req.body; // get data from request

  try {
    // Check if email already exists
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: 'Email already registered' });

    // Create user in database (password gets hashed automatically by the model)
    const user = await User.create({ name, email, password });

    // Send back user info + token
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// LOGIN: POST /api/auth/login
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    // Check user exists AND password matches
    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET PROFILE: GET /api/auth/profile (protected)
const getProfile = async (req, res) => {
  // req.user is already set by authMiddleware
  res.json({ _id: req.user._id, name: req.user.name, email: req.user.email });
};

module.exports = { registerUser, loginUser, getProfile };