const RecordedClass = require("../models/RecordedClass");

exports.getRecordedClasses = async (req, res) => {
  try {
    const classes = await RecordedClass.find().sort({ createdAt: -1 });
    res.json(classes);
  } catch (err) {
    res.status(500).json({
      message: "Failed to fetch recorded classes",
      error: err.message,
    });
  }
};

exports.addRecordedClass = async (req, res) => {
  try {
    const newClass = new RecordedClass(req.body);
    await newClass.save();

    res.status(201).json({
      message: "Recorded class created successfully",
      data: newClass,
    });
  } catch (err) {
    res.status(500).json({
      message: "Failed to create recorded class",
      error: err.message,
    });
  }
};

exports.updateRecordedClass = async (req, res) => {
  try {
    const updated = await RecordedClass.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Recorded class not found" });
    }

    res.json({
      message: "Recorded class updated successfully",
      data: updated,
    });
  } catch (err) {
    res.status(500).json({
      message: "Failed to update recorded class",
      error: err.message,
    });
  }
};

exports.deleteRecordedClass = async (req, res) => {
  try {
    const deleted = await RecordedClass.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Recorded class not found" });
    }

    res.json({
      message: "Recorded class deleted successfully",
      data: deleted,
    });
  } catch (err) {
    res.status(500).json({
      message: "Failed to delete recorded class",
      error: err.message,
    });
  }
};