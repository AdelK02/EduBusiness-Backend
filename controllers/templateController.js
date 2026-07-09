// controllers/templateController.js
const Template = require("../models/Template");

exports.uploadTemplate = async (req, res) => {
  try {
    const { name, course } = req.body;

    const template = await Template.create({
      name,
      course,
      image: req.file.path
    });

    res.json(template);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getTemplates = async (req, res) => {
  const templates = await Template.find();
  res.json(templates);
};