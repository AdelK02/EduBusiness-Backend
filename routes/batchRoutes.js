const express = require("express");
const router = express.Router();

const {
getBatches,
addBatch,
updateBatch,
deleteBatch
} = require("../controllers/batchController");

router.get("/",getBatches);
router.post("/",addBatch);
router.put("/:id",updateBatch);
router.delete("/:id",deleteBatch);

module.exports = router;