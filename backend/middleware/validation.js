const { body, param, query, validationResult } = require("express-validator");

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errors.array()
    });
  }
  next();
};

const validateUser = [
  body("username")
    .isLength({ min: 3, max: 30 })
    .withMessage("Username must be between 3 and 30 characters")
    .matches(/^[a-zA-Z0-9_]+$/)
    .withMessage("Username can only contain letters, numbers, and underscores"),
  body("email")
    .isEmail()
    .normalizeEmail()
    .withMessage("Please provide a valid email"),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long"),
  handleValidationErrors
];

const validateLogin = [
  body("email")
    .isEmail()
    .normalizeEmail()
    .withMessage("Please provide a valid email"),
  body("password")
    .notEmpty()
    .withMessage("Password is required"),
  handleValidationErrors
];

const validateMovie = [
  body("title")
    .trim()
    .isLength({ min: 1, max: 200 })
    .withMessage("Title must be between 1 and 200 characters"),
  body("genre")
    .isArray({ min: 1 })
    .withMessage("At least one genre is required"),
  body("releaseYear")
    .isInt({ min: 1888, max: new Date().getFullYear() + 5 })
    .withMessage("Please provide a valid release year"),
  body("director")
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage("Director name must be between 1 and 100 characters"),
  body("synopsis")
    .trim()
    .isLength({ min: 10, max: 2000 })
    .withMessage("Synopsis must be between 10 and 2000 characters"),
  handleValidationErrors
];

const validateReview = [
  body("rating")
    .isInt({ min: 1, max: 5 })
    .withMessage("Rating must be between 1 and 5"),
  body("reviewText")
    .trim()
    .isLength({ min: 10, max: 2000 })
    .withMessage("Review text must be between 10 and 2000 characters"),
  handleValidationErrors
];

const validateObjectId = [
  param("id")
    .isMongoId()
    .withMessage("Invalid ID format"),
  handleValidationErrors
];

const validatePagination = [
  query("page")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Page must be a positive integer"),
  query("limit")
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage("Limit must be between 1 and 100"),
  handleValidationErrors
];

module.exports = {
  validateUser,
  validateLogin,
  validateMovie,
  validateReview,
  validateObjectId,
  validatePagination,
  handleValidationErrors
};
