const express = require("express");
const router = express.Router();
const liveClassController = require("../controllers/liveClassController");

// teacher
router.post("/", liveClassController.createClass);
router.get("/my/:teacherId", liveClassController.getMyClasses);
router.put("/:id", liveClassController.updateClass);
router.delete("/:id", liveClassController.deleteClass);

// admin
router.get("/", liveClassController.getAllClasses);

// student
router.get("/student/:course/:batch", liveClassController.getStudentClasses);

module.exports = router;