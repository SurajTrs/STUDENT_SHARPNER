const express = require('express');
const jwt = require('jsonwebtoken');  // Import JWT
const router = express.Router();
const UserDetails = require('../models/UserDetails');

// @route   POST /api/user-details/submit
router.post('/submit', async (req, res) => {
  try {
    const { name, email, address, school, studentClass } = req.body;

    // Basic validation
    if (!name || !email || !address || !school || !studentClass) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'Please provide a valid email' });
    }

    // Create a new user
    const newUser = new UserDetails({
      name,
      email,
      address,
      school,
      studentClass,
    });

    // Save user details to the database
    await newUser.save();

    // Generate a JWT token (in a real app, the token would contain user info)
    const token = jwt.sign({ userId: newUser._id }, process.env.JWT_SECRET, { expiresIn: '1h' });

    // Send response with the token
    res.status(201).json({
      message: 'User details saved successfully',
      token,  // Send the token in the response
    });
  } catch (error) {
    console.error('❌ Error saving user details:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
