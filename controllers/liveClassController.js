const LiveClass = require("../models/LiveClass");
const Teacher = require("../models/Teacher");

/* ================ CREATE CLASS ================ */
exports.createClass = async (req, res) => {
  try {
    const { teacherId, course, batch, topic, date, time, link } = req.body;

    if (!teacherId || !course || !batch || !topic || !date || !time || !link)
      return res.status(400).json({ message: "All fields required" });

    // Use _id instead of employeeId
    const teacher = await Teacher.findById(teacherId);
    if (!teacher) return res.status(404).json({ message: "Teacher not found" });

    const liveClass = new LiveClass({
      teacherId,
      teacherName: teacher.name,
      course,
      batch,
      topic,
      date,
      time,
      link,
    });

    await liveClass.save();
    res.json({ message: "Class created successfully", liveClass });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* ================ GET MY CLASSES (TEACHER) ================ */
exports.getMyClasses = async (req, res) => {
  try {
    const classes = await LiveClass.find({ teacherId: req.params.teacherId })
      .sort({ date: -1 });
    res.json(classes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* ================ GET ALL CLASSES (ADMIN) ================ */
exports.getAllClasses = async (req, res) => {
  try {
    const classes = await LiveClass.find().sort({ date: -1 });
    res.json(classes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* ================ UPDATE CLASS ================ */
exports.updateClass = async (req, res) => {
  try {
    const liveClass = await LiveClass.findById(req.params.id);
    if (!liveClass) return res.status(404).json({ message: "Class not found" });

    const updates = req.body;
    Object.assign(liveClass, updates);
    await liveClass.save();

    res.json({ message: "Class updated", liveClass });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* ================ DELETE CLASS ================ */
exports.deleteClass = async (req, res) => {
  try {
    const liveClass = await LiveClass.findById(req.params.id);
    if (!liveClass) return res.status(404).json({ message: "Class not found" });

    await LiveClass.findByIdAndDelete(req.params.id);
    res.json({ message: "Class deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* ================ GET CLASSES FOR STUDENT ================ */
exports.getStudentClasses = async (req, res) => {
  try {
    const { course, batch } = req.params;
    const classes = await LiveClass.find({ course, batch }).sort({ date: -1 });
    res.json(classes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};