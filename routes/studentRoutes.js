const express = require("express");
const router = express.Router();
const Student = require("../models/Student");

router.post("/", async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.json({ message: "Student saved", student });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error saving student" });
  }
});

router.get("/", async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: "Error fetching students" });
  }
});

module.exports = router;
