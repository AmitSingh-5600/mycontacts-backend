const express = require("express");
const dotenv = require("dotenv").config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use("/", require("./routes/contactRoutes"));

app.listen(PORT, () => {
  console.log(`app is running on the port ${PORT}`);
});
