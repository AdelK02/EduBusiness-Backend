const mongoose = require("mongoose");

const liveClassSchema = new mongoose.Schema({
  teacherId: { type: String, required: true },
  teacherName: { type: String, required: true },
  course: { type: String, required: true },
  batch: { type: String, required: true },
  topic: { type: String, required: true },
  date: { type: Date, required: true },
  time: { type: String, required: true }, // e.g., "10:00 AM"
  link: { type: String, required: true },
}, { timestamps: true });

module.exports = mongoose.model("LiveClass", liveClassSchema);