// controllers/playlistController.js
const Playlist = require("../models/playlistModel"); // make sure your model exists

// Add a new playlist
exports.addPlaylist = async (req, res) => {
  try {
    const { name, songs, user } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Playlist name is required" });
    }

    const newPlaylist = new Playlist({
      name,
      songs: songs || [],
      user
    });

    await newPlaylist.save();

    res.status(201).json({
      message: "Playlist added successfully",
      playlist: newPlaylist,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all playlists
exports.getPlaylists = async (req, res) => {
  try {
    const playlists = await Playlist.find();
    res.status(200).json(playlists);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
