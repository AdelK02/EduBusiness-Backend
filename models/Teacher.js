
const mongoose = require("mongoose");

const teacherSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  employeeId: { type: String, required: true },
  course: { type: String, required: true },
  password: { type: String, required: true },
  //
  Courses: { type: String, required: true },
  Branches: { type: String, required: true },
  Students:{ type: String, required: true }, 
  //
  role: { type: String, default: "teacher" }
});

module.exports = mongoose.model("Teacher", teacherSchema);