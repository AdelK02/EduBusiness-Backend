// models/Template.js
const mongoose = require("mongoose");

const templateSchema = new mongoose.Schema({
  name: String,
  course: String, // MCA, BCA etc
  image: String   // image path
});

module.exports = mongoose.model("Template", templateSchema);