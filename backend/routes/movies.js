const express = require("express");
const Movie = require("../models/Movie");
const Review = require("../models/Review");
const { auth, adminAuth, optionalAuth } = require("../middleware/auth");
const { validateMovie, validateObjectId, validatePagination } = require("../middleware/validation");

const router = express.Router();

router.get("/", validatePagination, optionalAuth, async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 12,
      genre,
      year,
      director,
      search,
      sortBy = "createdAt",
      sortOrder = "desc",
      minRating,
      maxRating
    } = req.query;

    const query = { isActive: true };

    if (genre) {
      query.genre = { $in: Array.isArray(genre) ? genre : [genre] };
    }

    if (year) {
      query.releaseYear = year;
    }

    if (director) {
      query.director = { $regex: director, $options: "i" };
    }

    if (search) {
      query.$text = { $search: search };
    }

    if (minRating || maxRating) {
      query.averageRating = {};
      if (minRating) query.averageRating.$gte = parseFloat(minRating);
      if (maxRating) query.averageRating.$lte = parseFloat(maxRating);
    }

    const sort = {};
    sort[sortBy] = sortOrder === "asc" ? 1 : -1;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [movies, total] = await Promise.all([
      Movie.find(query)
        .sort(sort)
        .skip(skip)
        .limit(parseInt(limit))
        .populate("addedBy", "username")
        .lean(),
      Movie.countDocuments(query)
    ]);

    const totalPages = Math.ceil(total / parseInt(limit));

    res.status(200).json({
      success: true,
      data: {
        movies,
        pagination: {
          currentPage: parseInt(page),
          totalPages,
          totalMovies: total,
          hasNextPage: parseInt(page) < totalPages,
          hasPreviousPage: parseInt(page) > 1
        }
      }
    });
  } catch (error) {
    next(error);
  }
});

router.get("/featured", async (req, res, next) => {
  try {
    const featuredMovies = await Movie.find({ isActive: true })
      .sort({ averageRating: -1, totalRatings: -1 })
      .limit(6)
      .populate("addedBy", "username")
      .lean();

    res.status(200).json({
      success: true,
      data: {
        movies: featuredMovies
      }
    });
  } catch (error) {
    next(error);
  }
});

router.get("/trending", async (req, res, next) => {
  try {
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

    const trendingMovies = await Movie.find({ 
      isActive: true,
      createdAt: { $gte: oneWeekAgo }
    })
      .sort({ totalRatings: -1, averageRating: -1 })
      .limit(6)
      .populate("addedBy", "username")
      .lean();

    res.status(200).json({
      success: true,
      data: {
        movies: trendingMovies
      }
    });
  } catch (error) {
    next(error);
  }
});

router.get("/:id", validateObjectId, optionalAuth, async (req, res, next) => {
  try {
    const movie = await Movie.findOne({ _id: req.params.id, isActive: true })
      .populate("addedBy", "username profilePicture");

    if (!movie) {
      return res.status(404).json({
        success: false,
        message: "Movie not found"
      });
    }

    const reviews = await Review.find({ movie: req.params.id, isActive: true })
      .populate("user", "username profilePicture")
      .sort({ createdAt: -1 })
      .limit(10);

    res.status(200).json({
      success: true,
      data: {
        movie,
        reviews
      }
    });
  } catch (error) {
    next(error);
  }
});

router.post("/", adminAuth, validateMovie, async (req, res, next) => {
  try {
    const movieData = {
      ...req.body,
      addedBy: req.user._id
    };

    const movie = await Movie.create(movieData);
    await movie.populate("addedBy", "username");

    res.status(201).json({
      success: true,
      message: "Movie created successfully",
      data: {
        movie
      }
    });
  } catch (error) {
    next(error);
  }
});

router.put("/:id", validateObjectId, adminAuth, validateMovie, async (req, res, next) => {
  try {
    const movie = await Movie.findOneAndUpdate(
      { _id: req.params.id, isActive: true },
      req.body,
      { new: true, runValidators: true }
    ).populate("addedBy", "username");

    if (!movie) {
      return res.status(404).json({
        success: false,
        message: "Movie not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Movie updated successfully",
      data: {
        movie
      }
    });
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", validateObjectId, adminAuth, async (req, res, next) => {
  try {
    const movie = await Movie.findOneAndUpdate(
      { _id: req.params.id, isActive: true },
      { isActive: false },
      { new: true }
    );

    if (!movie) {
      return res.status(404).json({
        success: false,
        message: "Movie not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Movie deleted successfully"
    });
  } catch (error) {
    next(error);
  }
});

router.get("/:id/reviews", validateObjectId, validatePagination, async (req, res, next) => {
  try {
    const { page = 1, limit = 10, sortBy = "createdAt", sortOrder = "desc" } = req.query;

    const sort = {};
    sort[sortBy] = sortOrder === "asc" ? 1 : -1;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [reviews, total] = await Promise.all([
      Review.find({ movie: req.params.id, isActive: true })
        .populate("user", "username profilePicture")
        .sort(sort)
        .skip(skip)
        .limit(parseInt(limit)),
      Review.countDocuments({ movie: req.params.id, isActive: true })
    ]);

    const totalPages = Math.ceil(total / parseInt(limit));

    res.status(200).json({
      success: true,
      data: {
        reviews,
        pagination: {
          currentPage: parseInt(page),
          totalPages,
          totalReviews: total,
          hasNextPage: parseInt(page) < totalPages,
          hasPreviousPage: parseInt(page) > 1
        }
      }
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
