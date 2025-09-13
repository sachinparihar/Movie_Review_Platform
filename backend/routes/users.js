const express = require("express");
const User = require("../models/User");
const Review = require("../models/Review");
const Watchlist = require("../models/Watchlist");
const { auth } = require("../middleware/auth");
const { validateObjectId, validatePagination } = require("../middleware/validation");

const router = express.Router();

router.get("/:id", validateObjectId, async (req, res, next) => {
  try {
    const user = await User.findOne({ _id: req.params.id, isActive: true });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    const reviewCount = await Review.countDocuments({ 
      user: req.params.id, 
      isActive: true 
    });

    const watchlistCount = await Watchlist.countDocuments({ 
      user: req.params.id 
    });

    res.status(200).json({
      success: true,
      data: {
        user: {
          ...user.toJSON(),
          reviewCount,
          watchlistCount
        }
      }
    });
  } catch (error) {
    next(error);
  }
});

router.put("/:id", validateObjectId, auth, async (req, res, next) => {
  try {
    if (req.user._id.toString() !== req.params.id) {
      return res.status(403).json({
        success: false,
        message: "Access denied. You can only update your own profile."
      });
    }

    const allowedUpdates = ["username", "bio", "profilePicture"];
    const updates = {};

    Object.keys(req.body).forEach(key => {
      if (allowedUpdates.includes(key)) {
        updates[key] = req.body[key];
      }
    });

    if (updates.username) {
      const existingUser = await User.findOne({
        username: updates.username,
        _id: { $ne: req.params.id }
      });

      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: "Username already taken"
        });
      }
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: {
        user
      }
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
      Review.find({ user: req.params.id, isActive: true })
        .populate("movie", "title posterUrl averageRating releaseYear")
        .sort(sort)
        .skip(skip)
        .limit(parseInt(limit)),
      Review.countDocuments({ user: req.params.id, isActive: true })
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

router.get("/:id/watchlist", validateObjectId, auth, validatePagination, async (req, res, next) => {
  try {
    if (req.user._id.toString() !== req.params.id) {
      return res.status(403).json({
        success: false,
        message: "Access denied. You can only view your own watchlist."
      });
    }

    const { page = 1, limit = 12, priority, isWatched } = req.query;

    const query = { user: req.params.id };

    if (priority) {
      query.priority = priority;
    }

    if (isWatched !== undefined) {
      query.isWatched = isWatched === "true";
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [watchlistItems, total] = await Promise.all([
      Watchlist.find(query)
        .populate("movie", "title posterUrl averageRating releaseYear genre")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      Watchlist.countDocuments(query)
    ]);

    const totalPages = Math.ceil(total / parseInt(limit));

    res.status(200).json({
      success: true,
      data: {
        watchlist: watchlistItems,
        pagination: {
          currentPage: parseInt(page),
          totalPages,
          totalItems: total,
          hasNextPage: parseInt(page) < totalPages,
          hasPreviousPage: parseInt(page) > 1
        }
      }
    });
  } catch (error) {
    next(error);
  }
});

router.post("/:id/watchlist", validateObjectId, auth, async (req, res, next) => {
  try {
    if (req.user._id.toString() !== req.params.id) {
      return res.status(403).json({
        success: false,
        message: "Access denied. You can only modify your own watchlist."
      });
    }

    const { movieId, priority = "medium", notes = "" } = req.body;

    if (!movieId) {
      return res.status(400).json({
        success: false,
        message: "Movie ID is required"
      });
    }

    const existingItem = await Watchlist.findOne({
      user: req.params.id,
      movie: movieId
    });

    if (existingItem) {
      return res.status(400).json({
        success: false,
        message: "Movie already in watchlist"
      });
    }

    const watchlistItem = await Watchlist.create({
      user: req.params.id,
      movie: movieId,
      priority,
      notes
    });

    await watchlistItem.populate("movie", "title posterUrl averageRating releaseYear");

    res.status(201).json({
      success: true,
      message: "Movie added to watchlist",
      data: {
        watchlistItem
      }
    });
  } catch (error) {
    next(error);
  }
});

router.delete("/:id/watchlist/:movieId", validateObjectId, auth, async (req, res, next) => {
  try {
    if (req.user._id.toString() !== req.params.id) {
      return res.status(403).json({
        success: false,
        message: "Access denied. You can only modify your own watchlist."
      });
    }

    const watchlistItem = await Watchlist.findOneAndDelete({
      user: req.params.id,
      movie: req.params.movieId
    });

    if (!watchlistItem) {
      return res.status(404).json({
        success: false,
        message: "Movie not found in watchlist"
      });
    }

    res.status(200).json({
      success: true,
      message: "Movie removed from watchlist"
    });
  } catch (error) {
    next(error);
  }
});

router.put("/:id/watchlist/:movieId", validateObjectId, auth, async (req, res, next) => {
  try {
    if (req.user._id.toString() !== req.params.id) {
      return res.status(403).json({
        success: false,
        message: "Access denied. You can only modify your own watchlist."
      });
    }

    const { priority, notes, isWatched, watchedDate } = req.body;

    const updates = {};
    if (priority) updates.priority = priority;
    if (notes !== undefined) updates.notes = notes;
    if (isWatched !== undefined) {
      updates.isWatched = isWatched;
      if (isWatched && !watchedDate) {
        updates.watchedDate = new Date();
      } else if (!isWatched) {
        updates.watchedDate = null;
      }
    }

    const watchlistItem = await Watchlist.findOneAndUpdate(
      { user: req.params.id, movie: req.params.movieId },
      updates,
      { new: true }
    ).populate("movie", "title posterUrl averageRating releaseYear");

    if (!watchlistItem) {
      return res.status(404).json({
        success: false,
        message: "Movie not found in watchlist"
      });
    }

    res.status(200).json({
      success: true,
      message: "Watchlist item updated",
      data: {
        watchlistItem
      }
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
