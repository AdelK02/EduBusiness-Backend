const express = require("express");
const router = express.Router();
const reminderController = require("../controllers/reminderController");

router.post("/send", reminderController.sendReminder);

module.exports = router;