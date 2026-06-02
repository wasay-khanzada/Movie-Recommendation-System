const mongoose = require("mongoose");

const WatchlistSchema = new mongoose.Schema(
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
    title: { type: String, required: true },
    genres: { type: String, default: "" },
    year: { type: Number, default: null },
    status: {
      type: String,
      enum: ["want_to_watch", "watching", "watched"],
      default: "want_to_watch",
    },
  },
  { timestamps: true },
);

// One entry per user per movie
WatchlistSchema.index({ user: 1, movieId: 1 }, { unique: true });

module.exports = mongoose.model("Watchlist", WatchlistSchema);
