const express = require("express");
const multer = require("multer");
const path = require("path");
const File = require("../models/File");

const router = express.Router();

// uploads folder path
const uploadFolder = path.join(__dirname, "..", "uploads");

// Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadFolder);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, uniqueSuffix + ext);
  },
});

// 2 MB limit
const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB
});

// POST /api/files/upload  (admin)
router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res
        .status(400)
        .json({ success: false, message: "No file uploaded" });
    }

    const file = req.file;
    const url = `${req.protocol}://${req.get("host")}/uploads/${file.filename}`;

    const saved = await File.create({
      originalName: file.originalname,
      fileName: file.filename,
      size: file.size,
      mimeType: file.mimetype,
      url,
    });

    res.json({
      success: true,
      message: "File uploaded",
      file: saved,
    });
  } catch (err) {
    console.error("Upload error:", err.message);
    let message = "Upload failed";
    if (err.code === "LIMIT_FILE_SIZE") {
      message = "File too large. Max 2MB allowed.";
    }
    res.status(500).json({ success: false, message });
  }
});

// GET /api/files/latest  (student + admin)
router.get("/latest", async (req, res) => {
  try {
    const latest = await File.findOne().sort({ createdAt: -1 });
    res.json(latest);
  } catch (err) {
    console.error("Fetch latest file error:", err.message);
    res.status(500).json({ message: "Error fetching file" });
  }
});

module.exports = router;
