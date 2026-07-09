const Payment = require("../models/Payment");

/* STUDENT REQUEST PAYMENT */
exports.requestPayment = async (req, res) => {
  try {
    const { studentId, amount, utr } = req.body;

    let payment = await Payment.findOne({ studentId });
    if (!payment) {
      payment = new Payment({
        studentId,
        total: 0,
        paid: 0
      });
    }

    payment.history.push({
      amount,
      utr,
      status: "Requested",
      date: new Date()
    });

    // Update total for display purposes
    payment.total += amount;

    await payment.save();
    res.json({ message: "Payment request sent", payment });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* GET ALL PAYMENTS (ADMIN) */
exports.getAllPayments = async (req, res) => {
  try {
    const payments = await Payment.find();
    res.json(payments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* GET PAYMENT OF A STUDENT */
exports.getStudentPayment = async (req, res) => {
  try {
    const payment = await Payment.findOne({ studentId: req.params.id });
    if (!payment) return res.status(404).json({ message: "Payment not found" });
    res.json(payment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* UPDATE STATUS (ADMIN) */
exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const payment = await Payment.findOne({ studentId: req.params.id });
    if (!payment) return res.status(404).json({ message: "Payment not found" });

    // Find last "Requested" payment
    const lastIndex = payment.history.findIndex((h) => h.status === "Requested");
    if (lastIndex === -1) return res.status(400).json({ message: "No pending payment request" });

    // Update status
    payment.history[lastIndex].status = status;

    // Update total paid if Accepted/Completed
    if (status === "Accepted" || status === "Completed") {
      payment.paid += payment.history[lastIndex].amount;
    }

    // Update overall status
    payment.status = status;

    await payment.save();
    res.json({ message: "Status updated successfully", payment });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* UNDO LAST STATUS (ADMIN) */
exports.undoStatus = async (req, res) => {
  try {
    const payment = await Payment.findOne({ studentId: req.params.id });
    if (!payment) return res.status(404).json({ message: "Payment not found" });

    const last = payment.history[payment.history.length - 1];
    if (!last) return res.status(400).json({ message: "No payment history" });

    // Revert paid if status was accepted/completed
    if (last.status === "Accepted" || last.status === "Completed") {
      payment.paid -= last.amount;
    }

    last.status = "Pending";
    payment.status = "Pending";

    await payment.save();
    res.json({ message: "Undo success", payment });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* SEND REMINDER (ADMIN placeholder) */
exports.sendReminder = async (req, res) => {
  try {
    const { studentId, balance, phone } = req.body;

    // Normally send SMS/WhatsApp here
    console.log(`Reminder sent to ${phone}: Pending fees ₹${balance}`);

    res.json({ message: `Reminder sent to student with pending fees ₹${balance}` });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};