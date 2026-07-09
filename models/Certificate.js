const mongoose = require("mongoose");

const certificateSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: "Student" },
  course: { type: mongoose.Schema.Types.ObjectId, ref: "Course" },
  issueDate: { type: Date, default: Date.now },
  certificateId: { type: String, unique: true },
  fileUrl: { type: String } // PDF path
});

module.exports = mongoose.model("Certificate", certificateSchema);