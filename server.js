const express = require("express");
const dotenv = require("dotenv").config();
const app = express();
const PORT = process.env.PORT || 5000;

app.get("/api/contacts/", (req, res) => {
  res.json({ message: "Get all contacts" });
});
app.get("/api/contacts/:id", (req, res) => {
  res.json({ message: `Get specific contact ${req.params.id}` });
});
app.post("/api/contacts/", (req, res) => {
  res.json({ message: "create new contact" });
});
app.put("/api/contacts/:id", (req, res) => {
  res.json({ message: `update specific contact ${req.params.id}` });
});
app.delete("/api/contacts/:id", (req, res) => {
  res.json({ message: `delete specific contacts ${req.params.id}` });
});

app.listen(PORT, () => {
  console.log(`app is running on the port ${PORT}`);
});
