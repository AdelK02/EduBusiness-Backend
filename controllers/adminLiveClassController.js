const LiveClass = require("../models/LiveClass");
const Teacher = require("../models/Teacher");

exports.getTeachersWithClasses = async (req, res) => {
  try {
    const teachers = await Teacher.find({});
    console.log("ADMIN TEACHERS:", teachers); // debug

    const data = await Promise.all(
      teachers.map(async (teacher) => {
        const classes = await LiveClass.find({
          teacherEmail: teacher.email,
        });

        return {
          teacherId: teacher._id,
          name: teacher.name,
          email: teacher.email,
          employeeId: teacher.employeeId,
          course: teacher.course,
          classes,
        };
      })
    );

    res.status(200).json({ data });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};