const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  course: { type: String, required: true },
  batch: { type: String, required: true },
  date: { type: String, required: true }, // Format: YYYY-MM-DD
  time: { type: String, required: true }, // Store current time of submission
  records: [
    {
      studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
      status: { type: String, enum: ["Present", "Absent"], default: "Absent" }
    }
  ]
}, { timestamps: true });

// Ensure one record per course/batch per day
attendanceSchema.index({ course: 1, batch: 1, date: 1 }, { unique: true });

module.exports = mongoose.models.Attendance || mongoose.model("Attendance", attendanceSchema);