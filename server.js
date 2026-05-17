const express = require("express");
const dotenv = require("dotenv").config();
const app = express();
const userRoutes = require("./routes/userRoutes");
const contactRoutes = require("./routes/contactRoutes");
const errorHandler = require("./middleware/errorHandler");
const dbConnect = require("./config/dbConnect");
const PORT = process.env.PORT || 5000;

dbConnect();
app.use(express.json());
app.use("/api/users", userRoutes);
app.use("/api/contacts", contactRoutes);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`app is running on the port ${PORT}`);
});
