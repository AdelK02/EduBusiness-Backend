const express = require("express");
const router = express.Router();
const Attendance = require("../models/Attendance");
const Student = require("../models/Student");

// Save or Update Attendance
router.post("/", async (req, res) => {
  const { course, batch, records } = req.body;
  const today = new Date().toISOString().split('T')[0];
  const currentTime = new Date().toLocaleTimeString();

  try {
    const attendance = await Attendance.findOneAndUpdate(
      { course, batch, date: today },
      { 
        records, 
        time: currentTime // Update time to latest submission [cite: 31]
      },
      { upsert: true, new: true }
    );
    res.status(200).json({ message: "Attendance saved", date: today, time: currentTime });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get History for a specific course and batch 
router.get("/history", async (req, res) => {
  const { course, batch } = req.query;
  try {
    const history = await Attendance.find({ course, batch })
      .sort({ date: -1 })
      .populate("records.studentId", "name admissionNumber"); // Populate student details
    res.json(history);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;