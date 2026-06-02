const Watchlist = require("../models/Watchlist");

// ─── Get user watchlist  GET /api/watchlist ───────────────────────────────
exports.getWatchlist = async (req, res) => {
  try {
    const items = await Watchlist.find({ user: req.user._id }).sort({
      createdAt: -1,
    });
    res.json({ count: items.length, movies: items });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ NEW: Check karo ek movie watchlist mein hai ya nahi
// GET /api/watchlist/check/:movieId
exports.checkWatchlistStatus = async (req, res) => {
  try {
    const { movieId } = req.params;
    const item = await Watchlist.findOne({
      user: req.user._id,
      movieId: Number(movieId),
    });
    res.json({ inWatchlist: !!item });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ─── Add to watchlist  POST /api/watchlist ───────────────────────────────
exports.addToWatchlist = async (req, res) => {
  try {
    const { movieId, title, genres, year, status } = req.body;

    if (!movieId || !title) {
      return res.status(400).json({ error: "movieId and title are required" });
    }

    const existing = await Watchlist.findOne({ user: req.user._id, movieId });
    if (existing) {
      return res.status(400).json({ error: "Movie already in watchlist" });
    }

    const item = await Watchlist.create({
      user: req.user._id,
      movieId,
      title,
      genres: genres || "",
      year: year || null,
      status: status || "want_to_watch",
    });

    res.status(201).json({ message: "Added to watchlist", item });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ─── Update status  PUT /api/watchlist/:movieId ──────────────────────────
exports.updateStatus = async (req, res) => {
  try {
    const { movieId } = req.params;
    const { status } = req.body;

    const valid = ["want_to_watch", "watching", "watched"];
    if (!valid.includes(status)) {
      return res
        .status(400)
        .json({ error: `Status must be one of: ${valid.join(", ")}` });
    }

    const item = await Watchlist.findOneAndUpdate(
      { user: req.user._id, movieId: Number(movieId) },
      { status },
      { new: true },
    );

    if (!item)
      return res.status(404).json({ error: "Watchlist item not found" });
    res.json({ message: "Status updated", item });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ─── Remove from watchlist  DELETE /api/watchlist/:movieId ───────────────
exports.removeFromWatchlist = async (req, res) => {
  try {
    const { movieId } = req.params;

    const item = await Watchlist.findOneAndDelete({
      user: req.user._id,
      movieId: Number(movieId),
    });

    if (!item)
      return res.status(404).json({ error: "Watchlist item not found" });
    res.json({ message: "Removed from watchlist" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
