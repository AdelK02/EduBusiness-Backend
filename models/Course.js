const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  name:{
    type:String,
    required:true
  },
  duration:{
    type:String
  },
  fee:{
    type:String
  }
});

module.exports = mongoose.model("Course",courseSchema);