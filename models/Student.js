const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  course: { type: String },
  batch: { type: String },
  feeDetails: { type: String },
  admissionNumber: { type: String, unique: true },
  password: { type: String, required: true },
});

// Use "Student" as the model name and avoid overwrite
module.exports = mongoose.models.Student || mongoose.model("Student", studentSchema);