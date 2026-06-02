// ─────────────────────────────────────────────────────────────────────────────
// Yeh code apni  routes/watchlist.js  mein add karo
// Existing routes ke saath — bas ek naya GET route hai
// ─────────────────────────────────────────────────────────────────────────────

// routes/watchlist.js  (updated — sirf naya route add karo baaki same rahe)
const express = require("express");
const router = express.Router();
const {
  getWatchlist,
  addToWatchlist,
  updateStatus,
  removeFromWatchlist,
  checkWatchlistStatus, // ✅ NEW — import karo
} = require("../controllers/watchlistController");
const { protect } = require("../middleware/auth");

router.use(protect);

router.get("/", getWatchlist);
router.get("/check/:movieId", checkWatchlistStatus); // ✅ NEW route
router.post("/", addToWatchlist);
router.put("/:movieId", updateStatus);
router.delete("/:movieId", removeFromWatchlist);

module.exports = router;
