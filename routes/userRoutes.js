const express = require("express");
const router = express.Router();

router.route("/register").post((req, res) => {
  res.status(200).json({ message: "Register User" });
});
router.route("/login").post((req, res) => {
  res.status(200).json({ message: "Login user after checking credentials" });
});
router.route("/current").get((req, res) => {
  res.status(200).json({ message: "Get details of the current user" });
});

module.exports = router;
