const mongoose = require("mongoose");

const watchlistSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: [true, "User is required"]
  },
  movie: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Movie",
    required: [true, "Movie is required"]
  },
  priority: {
    type: String,
    enum: ["low", "medium", "high"],
    default: "medium"
  },
  notes: {
    type: String,
    maxlength: [500, "Notes cannot exceed 500 characters"],
    default: ""
  },
  isWatched: {
    type: Boolean,
    default: false
  },
  watchedDate: {
    type: Date
  }
}, {
  timestamps: true
});

watchlistSchema.index({ user: 1, movie: 1 }, { unique: true });
watchlistSchema.index({ user: 1 });
watchlistSchema.index({ movie: 1 });
watchlistSchema.index({ priority: 1 });
watchlistSchema.index({ isWatched: 1 });

module.exports = mongoose.model("Watchlist", watchlistSchema);
