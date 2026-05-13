const express = require("express");
const dotenv = require("dotenv").config();
const app = express();
const Router = require("./routes/contactRoutes");
const errorHandler = require("./middleware/errorHandler");
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use("/api/contacts", Router);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`app is running on the port ${PORT}`);
});
