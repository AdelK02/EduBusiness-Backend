const mongoose = require("mongoose");

const reminderSchema = new mongoose.Schema({
  liveClassId: { type: mongoose.Schema.Types.ObjectId, ref: "LiveClass", required: true },
  message: { type: String, required: true },
  sendTime: { type: Date, required: true },
  sent: { type: Boolean, default: false },
  optionalField: { type: String }, // optional field if needed
}, { timestamps: true });

module.exports = mongoose.model("Reminder", reminderSchema);