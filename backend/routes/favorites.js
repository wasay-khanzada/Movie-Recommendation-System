// backend/routes/favorites.js
const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/auth");
const {
  getFavorites,
  toggleFavorite,
} = require("../controllers/favoritesController");

router.use(protect);
router.get("/", getFavorites);
router.post("/toggle", toggleFavorite);

module.exports = router;
