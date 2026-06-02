// ─────────────────────────────────────────────────────────────────────────────
// routes/ratings.js  — apni existing file yeh se replace karo
// ─────────────────────────────────────────────────────────────────────────────
const express = require("express");
const router = express.Router();
const {
  rateMovie,
  getMyRating,
  getAllRatings,
} = require("../controllers/ratingsController");
const { protect } = require("../middleware/auth");

router.use(protect);

router.get("/", getAllRatings);
router.get("/:movieId", getMyRating); // ✅ NEW — user ki specific movie rating
router.post("/", rateMovie);

module.exports = router;
