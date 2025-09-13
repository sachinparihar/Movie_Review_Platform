const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Movie title is required"],
    trim: true,
    maxlength: [200, "Title cannot exceed 200 characters"]
  },
  genre: [{
    type: String,
    required: true,
    enum: [
      "Action", "Adventure", "Animation", "Biography", "Comedy",
      "Crime", "Documentary", "Drama", "Family", "Fantasy",
      "History", "Horror", "Music", "Mystery", "Romance",
      "Sci-Fi", "Sport", "Thriller", "War", "Western"
    ]
  }],
  releaseYear: {
    type: Number,
    required: [true, "Release year is required"],
    min: [1888, "Release year cannot be before 1888"],
    max: [new Date().getFullYear() + 5, "Release year cannot be more than 5 years in the future"]
  },
  director: {
    type: String,
    required: [true, "Director is required"],
    trim: true,
    maxlength: [100, "Director name cannot exceed 100 characters"]
  },
  cast: [{
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: [100, "Actor name cannot exceed 100 characters"]
    },
    character: {
      type: String,
      trim: true,
      maxlength: [100, "Character name cannot exceed 100 characters"]
    }
  }],
  synopsis: {
    type: String,
    required: [true, "Synopsis is required"],
    trim: true,
    maxlength: [2000, "Synopsis cannot exceed 2000 characters"]
  },
  posterUrl: {
    type: String,
    default: ""
  },
  trailerUrl: {
    type: String,
    default: ""
  },
  duration: {
    type: Number,
    min: [1, "Duration must be at least 1 minute"]
  },
  language: {
    type: String,
    default: "English"
  },
  country: {
    type: String,
    default: "USA"
  },
  budget: {
    type: Number,
    min: [0, "Budget cannot be negative"]
  },
  boxOffice: {
    type: Number,
    min: [0, "Box office cannot be negative"]
  },
  averageRating: {
    type: Number,
    default: 0,
    min: [0, "Rating cannot be below 0"],
    max: [5, "Rating cannot be above 5"]
  },
  totalRatings: {
    type: Number,
    default: 0,
    min: [0, "Total ratings cannot be negative"]
  },
  totalReviews: {
    type: Number,
    default: 0,
    min: [0, "Total reviews cannot be negative"]
  },
  tmdbId: {
    type: String,
    unique: true,
    sparse: true
  },
  imdbId: {
    type: String,
    unique: true,
    sparse: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  addedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  }
}, {
  timestamps: true
});

movieSchema.index({ title: "text", synopsis: "text", director: "text" });
movieSchema.index({ genre: 1 });
movieSchema.index({ releaseYear: 1 });
movieSchema.index({ averageRating: -1 });
movieSchema.index({ totalRatings: -1 });

movieSchema.methods.updateRating = async function() {
  const Review = mongoose.model("Review");
  const ratings = await Review.aggregate([
    { $match: { movie: this._id } },
    {
      $group: {
        _id: null,
        avgRating: { $avg: "$rating" },
        totalRatings: { $sum: 1 }
      }
    }
  ]);

  if (ratings.length > 0) {
    this.averageRating = Math.round(ratings[0].avgRating * 10) / 10;
    this.totalRatings = ratings[0].totalRatings;
  } else {
    this.averageRating = 0;
    this.totalRatings = 0;
  }

  const totalReviews = await Review.countDocuments({ movie: this._id });
  this.totalReviews = totalReviews;

  await this.save();
};

module.exports = mongoose.model("Movie", movieSchema);
