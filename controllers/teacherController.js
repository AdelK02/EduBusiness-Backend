const Teacher = require("../models/Teacher");


// ADD TEACHER
exports.addTeacher = async (req, res) => {
  try {

    const { name, email, phone, employeeId, course, password } = req.body;

    const teacher = new Teacher({
      name,
      email,
      phone,
      employeeId,
      course,
      Courses, 
      Branches, 
      Students,
      password,
      role: "teacher"
    });

    await teacher.save();

    res.status(201).json({
      message: "Teacher Added Successfully",
      teacher
    });

  } catch (error) {
    res.status(500).json(error);
  }
};



// GET ALL TEACHERS
exports.getTeachers = async (req, res) => {
  try {

    const teachers = await Teacher.find();

    res.json(teachers);

  } catch (error) {
    res.status(500).json(error);
  }
};



// UPDATE TEACHER (PASSWORD ALSO EDITABLE)
exports.updateTeacher = async (req, res) => {
  try {

    const { id } = req.params;
    const { name, email, phone, employeeId, course, password } = req.body;

    const updateData = {
      name,
      email,
      phone,
      employeeId,
      course
    };

    // update password only if provided
    if (password) {
      updateData.password = password;
    }

    const teacher = await Teacher.findByIdAndUpdate(
      id,
      updateData,
      { new: true }
    );

    res.json({
      message: "Teacher Updated Successfully",
      teacher
    });

  } catch (error) {
    res.status(500).json(error);
  }
};



// DELETE TEACHER
exports.deleteTeacher = async (req, res) => {
  try {

    const { id } = req.params;

    await Teacher.findByIdAndDelete(id);

    res.json({
      message: "Teacher Deleted Successfully"
    });

  } catch (error) {
    res.status(500).json(error);
  }
};