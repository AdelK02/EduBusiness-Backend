const mongoose = require("mongoose");

const feeSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  amount: Number,
  status: { type: String, enum: ["paid", "pending"], default: "pending" }
});

module.exports = mongoose.model("Fee", feeSchema);