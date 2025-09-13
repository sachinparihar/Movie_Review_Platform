const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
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
  rating: {
    type: Number,
    required: [true, "Rating is required"],
    min: [1, "Rating must be at least 1"],
    max: [5, "Rating cannot be more than 5"]
  },
  reviewText: {
    type: String,
    required: [true, "Review text is required"],
    trim: true,
    minlength: [10, "Review must be at least 10 characters"],
    maxlength: [2000, "Review cannot exceed 2000 characters"]
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  helpfulVotes: {
    type: Number,
    default: 0,
    min: [0, "Helpful votes cannot be negative"]
  },
  flaggedBy: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },
    reason: {
      type: String,
      enum: ["spam", "inappropriate", "offensive", "irrelevant", "other"]
    },
    flaggedAt: {
      type: Date,
      default: Date.now
    }
  }],
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

reviewSchema.index({ movie: 1, user: 1 }, { unique: true });
reviewSchema.index({ movie: 1 });
reviewSchema.index({ user: 1 });
reviewSchema.index({ rating: 1 });
reviewSchema.index({ createdAt: -1 });

reviewSchema.post("save", async function() {
  const Movie = mongoose.model("Movie");
  const movie = await Movie.findById(this.movie);
  if (movie) {
    await movie.updateRating();
  }
});

reviewSchema.post("remove", async function() {
  const Movie = mongoose.model("Movie");
  const movie = await Movie.findById(this.movie);
  if (movie) {
    await movie.updateRating();
  }
});

module.exports = mongoose.model("Review", reviewSchema);
