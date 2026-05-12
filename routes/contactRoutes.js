const express = require("express");
const router = express.Router();

router.route("/api/contacts/").get((req, res) => {
  res.json({ message: "Get all contacts" });
});

router.route("/api/contacts/:id").get((req, res) => {
  res.json({ message: `Get specific contact ${req.params.id}` });
});

router.route("/api/contacts/").post((req, res) => {
  res.json({ message: "create new contact" });
});

router.route("/api/contacts/:id").put((req, res) => {
  res.json({ message: `update specific contact ${req.params.id}` });
});

router.route("/api/contacts/:id").delete((req, res) => {
  res.json({ message: `delete specific contacts ${req.params.id}` });
});

module.exports = router;
