const express = require("express");
const router = express.Router();
const Student = require("../models/Student");

// GET students filtered by Course AND Batch
router.get("/", async (req, res) => {
  try {
    const { course, batch } = req.query;
    
    // Create a filter object dynamically
    let filter = {};
    if (course) filter.course = course;
    if (batch) filter.batch = batch;

    // Find students matching BOTH criteria
    const students = await Student.find(filter).sort({ name: 1 });
    
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: "Error fetching students", error: err.message });
  }
});
router.get("/report", async (req, res) => {
  try {
    const reports = await Attendance.find()
      .sort({ createdAt: -1 });

    const formatted = reports.map((item) => ({
      classId: item._id,
      topic: `${item.course} Class`,
      course: item.course,
      batch: item.batch,
      date: item.date,
      time: item.time,

      attendees: item.records
        .filter((r) => r.status === "Present")
        .map((r) => ({
          studentName: r.studentId?.name || "Student",
          joinTime: item.time,
        })),
    }));

    res.json(formatted);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

module.exports = router;