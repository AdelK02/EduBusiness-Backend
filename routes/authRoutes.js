const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");

// test route
router.get("/test", (req, res) => {
  res.send("Auth API working");
});

// login
router.post("/login", authController.login);

// get users
//router.get("/users", authController.getUsers);

module.exports = router;