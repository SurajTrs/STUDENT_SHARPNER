// routes/courseRoutes.js

const express = require('express');
const Course = require('../models/Course');

const router = express.Router();

// Get all courses
router.get('/', async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add a new course
router.post('/', async (req, res) => {
  try {
    const newCourse = new Course(req.body);
    await newCourse.save();
    res.status(201).json(newCourse);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get live courses by class level
router.get('/live/:classLevel', async (req, res) => {
  try {
    const { classLevel } = req.params;
    const liveCourses = await Course.find({ classLevel, isLive: true });
    res.json(liveCourses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
