const express = require("express");
const Review = require("../models/Review");
const Movie = require("../models/Movie");
const { auth } = require("../middleware/auth");
const { validateReview, validateObjectId } = require("../middleware/validation");

const router = express.Router();

router.post("/movies/:movieId", validateObjectId, auth, validateReview, async (req, res, next) => {
  try {
    const { movieId } = req.params;
    const { rating, reviewText } = req.body;

    const movie = await Movie.findOne({ _id: movieId, isActive: true });
    if (!movie) {
      return res.status(404).json({
        success: false,
        message: "Movie not found"
      });
    }

    const existingReview = await Review.findOne({
      user: req.user._id,
      movie: movieId
    });

    if (existingReview) {
      return res.status(400).json({
        success: false,
        message: "You have already reviewed this movie"
      });
    }

    const review = await Review.create({
      user: req.user._id,
      movie: movieId,
      rating,
      reviewText
    });

    await review.populate("user", "username profilePicture");

    res.status(201).json({
      success: true,
      message: "Review submitted successfully",
      data: {
        review
      }
    });
  } catch (error) {
    next(error);
  }
});

router.put("/:id", validateObjectId, auth, validateReview, async (req, res, next) => {
  try {
    const { rating, reviewText } = req.body;

    const review = await Review.findOne({
      _id: req.params.id,
      user: req.user._id,
      isActive: true
    });

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Review not found or unauthorized"
      });
    }

    review.rating = rating;
    review.reviewText = reviewText;
    await review.save();

    await review.populate("user", "username profilePicture");

    res.status(200).json({
      success: true,
      message: "Review updated successfully",
      data: {
        review
      }
    });
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", validateObjectId, auth, async (req, res, next) => {
  try {
    const review = await Review.findOne({
      _id: req.params.id,
      user: req.user._id,
      isActive: true
    });

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Review not found or unauthorized"
      });
    }

    review.isActive = false;
    await review.save();

    res.status(200).json({
      success: true,
      message: "Review deleted successfully"
    });
  } catch (error) {
    next(error);
  }
});

router.get("/:id", validateObjectId, async (req, res, next) => {
  try {
    const review = await Review.findOne({
      _id: req.params.id,
      isActive: true
    })
      .populate("user", "username profilePicture")
      .populate("movie", "title posterUrl");

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Review not found"
      });
    }

    res.status(200).json({
      success: true,
      data: {
        review
      }
    });
  } catch (error) {
    next(error);
  }
});

router.post("/:id/helpful", validateObjectId, auth, async (req, res, next) => {
  try {
    const review = await Review.findOne({
      _id: req.params.id,
      isActive: true
    });

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Review not found"
      });
    }

    if (review.user.toString() === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: "You cannot mark your own review as helpful"
      });
    }

    review.helpfulVotes += 1;
    await review.save();

    res.status(200).json({
      success: true,
      message: "Review marked as helpful",
      data: {
        helpfulVotes: review.helpfulVotes
      }
    });
  } catch (error) {
    next(error);
  }
});

router.post("/:id/flag", validateObjectId, auth, async (req, res, next) => {
  try {
    const { reason } = req.body;
    const validReasons = ["spam", "inappropriate", "offensive", "irrelevant", "other"];

    if (!reason || !validReasons.includes(reason)) {
      return res.status(400).json({
        success: false,
        message: "Valid reason is required for flagging"
      });
    }

    const review = await Review.findOne({
      _id: req.params.id,
      isActive: true
    });

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Review not found"
      });
    }

    const alreadyFlagged = review.flaggedBy.some(
      flag => flag.user.toString() === req.user._id.toString()
    );

    if (alreadyFlagged) {
      return res.status(400).json({
        success: false,
        message: "You have already flagged this review"
      });
    }

    review.flaggedBy.push({
      user: req.user._id,
      reason
    });

    await review.save();

    res.status(200).json({
      success: true,
      message: "Review flagged successfully"
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
