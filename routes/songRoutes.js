const express = require("express");
const router = express.Router();
const songController = require("../controllers/songController");
const auth = require("../middlewares/authAPI");
const admin = require("../middlewares/adminAPI");
const multer = require("multer");

// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});
const upload = multer({ storage });

// Routes

router.post("/upload", auth, admin, upload.single("audio"), songController.uploadSong);
router.get("/", songController.getAllSongs);
router.delete("/:id", auth, admin, songController.deleteSong);

module.exports = router;
