// routes/playlistRoutes.js
const express = require("express");
const router = express.Router();

const { addPlaylist, getPlaylists } = require("../controllers/playlistController");

// Routes
router.post("/add", addPlaylist);       // Add playlist
router.get("/", getPlaylists);          // Get all playlists

module.exports = router;
