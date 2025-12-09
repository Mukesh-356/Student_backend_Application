const mongoose = require("mongoose");

const fileSchema = new mongoose.Schema(
  {
    originalName: String,
    fileName: String,
    size: Number,
    mimeType: String,
    url: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("File", fileSchema);
