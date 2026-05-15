const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  // Check if the request has a token in the header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Extract the token (remove "Bearer " from the start)
      token = req.headers.authorization.split(' ')[1];

      // Verify the token is real and not expired
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Find the user and attach them to the request object
      req.user = await User.findById(decoded.id).select('-password');

      next(); // Continue to the actual route handler
    } catch (error) {
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};

module.exports = { protect };