const express = require("express");
const router = express.Router();
const multer = require("multer");
const { uploadTemplate, getTemplates } = require("../controllers/templateController");

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

router.post("/upload", upload.single("image"), uploadTemplate);
router.get("/", getTemplates);

module.exports = router;