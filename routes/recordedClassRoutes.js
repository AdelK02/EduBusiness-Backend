const express = require("express");
const router = express.Router();

const {
  getRecordedClasses,
  addRecordedClass,
  updateRecordedClass,
  deleteRecordedClass,
} = require("../controllers/recordedClassController");

router.get("/", getRecordedClasses);
router.post("/", addRecordedClass);
router.put("/:id", updateRecordedClass);
router.delete("/:id", deleteRecordedClass);

module.exports = router;