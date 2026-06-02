// ─────────────────────────────────────────────────────────────────────────────
// models/Rating.js — agar yeh model nahi bana tha toh yeh banao
// ─────────────────────────────────────────────────────────────────────────────
const mongoose = require("mongoose");

const RatingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    movieId: {
      type: Number,
      required: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 10,
    },
  },
  { timestamps: true },
);

// Ek user ek movie ko sirf ek baar rate kar sakta hai
RatingSchema.index({ user: 1, movieId: 1 }, { unique: true });

module.exports = mongoose.model("Rating", RatingSchema);
