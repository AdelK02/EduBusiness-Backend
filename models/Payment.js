const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({
  studentId: { type: String, required: true },
  total: { type: Number, default: 0 },
  paid: { type: Number, default: 0 },
  status: { type: String, default: "Pending" },
  history: [
    {
      amount: Number,
      utr: String,
      status: { type: String, default: "Pending" },
      date: { type: Date, default: Date.now },
    },
  ],
});

module.exports = mongoose.model("Payment", paymentSchema);