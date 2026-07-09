const express = require("express");
const router = express.Router();

const {
  addTeacher,
  getTeachers,
  updateTeacher,
  deleteTeacher
} = require("../controllers/teacherController");

router.post("/add", addTeacher);

router.get("/all", getTeachers);

router.put("/update/:id", updateTeacher);

router.delete("/delete/:id", deleteTeacher);

module.exports = router;