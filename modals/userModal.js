const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Add name as it is required"] },
    email: {
      type: String,
      required: [true, "Add email as it is required"],
      unique: [true, "The email id has already been used"],
    },
    password: {
      type: String,
      required: [true, "Add password as it is required"],
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("User", userSchema);
