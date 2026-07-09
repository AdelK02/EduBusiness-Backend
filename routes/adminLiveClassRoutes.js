const express = require("express");
const router = express.Router();

const {
  getTeachersWithClasses,
} = require("../controllers/adminLiveClassController");

// ✅ TEST
router.get("/test", (req, res) => {
  res.send("ADMIN OK");
});

// ✅ MAIN API
router.get("/teacher-classes", getTeachersWithClasses);

module.exports = router;