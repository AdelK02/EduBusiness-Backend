const mongoose = require("mongoose");

const RecordedClassSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    videoLink: {
      type: String,
      required: true,
      trim: true,
    },
    thumbnail: {
      type: String,
      default: "",
      trim: true,
    },
    duration: {
      type: String,
      required: true,
      trim: true,
    },
    course: {
      type: String,
      required: true,
      trim: true,
    },
    batch: {
      type: String,
      required: true,
      trim: true,
    },
    createdBy: {
    type: mongoose.Schema.Types.ObjectId,
  ref: "Teacher"
}
  },
  { timestamps: true }
);

module.exports = mongoose.model("RecordedClass", RecordedClassSchema);