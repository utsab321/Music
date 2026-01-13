const Song = require("../models/songModel");

// Upload song (Admin only)
exports.uploadSong = async (req, res) => {
  try {
    const { title, artist } = req.body;
    const audioUrl = req.file.path; // From multer
    const coverImage = req.body.coverImage || "";

    const song = new Song({
      title,
      artist,
      audioUrl,
      coverImage,
      uploadedBy: req.user.id
    });

    await song.save();
    res.status(201).json({ message: "Song uploaded successfully", song });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all songs
exports.getAllSongs = async (req, res) => {
  try {
    const songs = await Song.find().sort({ createdAt: -1 });
    res.json(songs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
exports.getSongs = async (req, res) => {
  try {
    const { search } = req.query;

    let query = {};
    if (search) {
      // Search by title or artist (case-insensitive)
      query = {
        $or: [
          { title: { $regex: search, $options: "i" } },
          { artist: { $regex: search, $options: "i" } },
        ],
      };
    }
      const songs = await Song.find(query);
    res.status(200).json(songs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete song (Admin only)
exports.deleteSong = async (req, res) => {
  try {
    const song = await Song.findByIdAndDelete(req.params.id);
    if (!song) return res.status(404).json({ message: "Song not found" });

    res.json({ message: "Song deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
