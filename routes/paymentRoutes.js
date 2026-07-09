const express = require("express");
const router = express.Router();
const controller = require("../controllers/paymentController");

// STUDENT
router.post("/request", controller.requestPayment);
router.get("/student/:id", controller.getStudentPayment);

// ADMIN
router.get("/all", controller.getAllPayments);
router.put("/status/:id", controller.updateStatus);
router.put("/undo/:id", controller.undoStatus);
router.post("/reminder", controller.sendReminder);

module.exports = router;