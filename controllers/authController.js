const User = require("../models/User");
const Student = require("../models/Student");
const Teacher = require("../models/Teacher");   // ADD THIS
const jwt = require("jsonwebtoken");

exports.login = async (req, res) => {

  try {

    const { email, password } = req.body;

    /* 1️⃣ ADMIN LOGIN */

    let user = await User.findOne({ email });

    if (user) {

      if (password !== user.password) {
        return res.status(400).json({ message: "Incorrect password" });
      }

      const token = jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET
      );

      return res.json({
        token,
        phone: user.phone,   // ✅ include phone
        user
      });

    }


    /* 2️⃣ TEACHER LOGIN */

    const teacher = await Teacher.findOne({ email });

    if (teacher) {

      if (password !== teacher.password) {
        return res.status(400).json({ message: "Incorrect password" });
      }

      const token = jwt.sign(
        { id: teacher._id, role: "teacher" },
        process.env.JWT_SECRET
      );

      return res.json({
        token,
        user: {
          _id: teacher._id,
          name: teacher.name,
          email: teacher.email,
          phone: teacher.phone,
          employeeId: teacher.employeeId,
          course: teacher.course,
          role: "teacher"
        }
      });

    }


    /* 3️⃣ STUDENT LOGIN */

    const student = await Student.findOne({ email });

    if (student) {

      if (password !== student.password) {
        return res.status(400).json({ message: "Incorrect password" });
      }

      const token = jwt.sign(
        { id: student._id, role: "student" },
        process.env.JWT_SECRET
      );

      return res.json({
        token,
        user: {
          _id: student._id,
          name: student.name,
          email: student.email,
          phone: student.phone,
          course: student.course,
          batch: student.batch,
          feeDetails: student.feeDetails,
          admissionNumber: student.admissionNumber,
          role: "student"
        }
      });

    }


    /* 4️⃣ USER NOT FOUND */

    return res.status(400).json({
      message: "User not found"
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server error"
    });

  }

};