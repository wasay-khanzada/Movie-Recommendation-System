// backend/controllers/favoritesController.js
const User = require("../models/User"); // ya jo bhi tera User model hai

exports.getFavorites = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate("favorites");
    res.json({ favorites: user.favorites || [] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.toggleFavorite = async (req, res) => {
  try {
    const { movieId } = req.body;
    if (!movieId) return res.status(400).json({ error: "movieId required" });

    const user = await User.findById(req.user.id);
    const idx = user.favorites?.indexOf(movieId) ?? -1;

    if (idx > -1) {
      user.favorites.splice(idx, 1); // already favorite → remove
    } else {
      user.favorites = [...(user.favorites || []), movieId]; // add
    }

    await user.save();
    res.json({ favorites: user.favorites });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
