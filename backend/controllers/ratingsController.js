const Rating = require("../models/Rating");

// ─── Rate a movie  POST /api/ratings ────────────────────────────────────
exports.rateMovie = async (req, res) => {
  try {
    const { movieId, rating } = req.body;

    if (!movieId || !rating) {
      return res.status(400).json({ error: "movieId and rating are required" });
    }
    if (rating < 1 || rating > 10) {
      return res.status(400).json({ error: "Rating must be between 1 and 10" });
    }

    // Upsert — agar pehle se hai toh update karo, nahi toh create karo
    const item = await Rating.findOneAndUpdate(
      { user: req.user._id, movieId: Number(movieId) },
      { rating: Number(rating) },
      { upsert: true, new: true },
    );

    res.json({ message: "Rating saved", item });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ NEW: Kisi movie ki user ki rating fetch karo
// GET /api/ratings/:movieId
exports.getMyRating = async (req, res) => {
  try {
    const { movieId } = req.params;
    const item = await Rating.findOne({
      user: req.user._id,
      movieId: Number(movieId),
    });
    // Rating na ho toh 0 return karo
    res.json({ rating: item?.rating || 0 });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ─── Get all user ratings  GET /api/ratings ──────────────────────────────
exports.getAllRatings = async (req, res) => {
  try {
    const items = await Rating.find({ user: req.user._id });
    res.json({ ratings: items });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
