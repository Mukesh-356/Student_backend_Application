const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    name: String,
    group: String,
    college: String,
    place: String,
    goal: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Student", studentSchema);
