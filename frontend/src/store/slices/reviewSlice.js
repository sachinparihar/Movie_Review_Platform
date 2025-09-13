import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import reviewService from "../../services/reviewService";
import { toast } from "react-toastify";

const initialState = {
  reviews: [],
  userReviews: [],
  currentReview: null,
  isLoading: false,
  error: null,
  pagination: {
    currentPage: 1,
    totalPages: 1,
    totalReviews: 0,
    hasNextPage: false,
    hasPreviousPage: false,
  },
};

// Async thunks
export const submitReview = createAsyncThunk(
  "review/submitReview",
  async ({ movieId, reviewData }, { rejectWithValue }) => {
    try {
      const response = await reviewService.submitReview(movieId, reviewData);
      toast.success("Review submitted successfully!");
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || "Failed to submit review";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const updateReview = createAsyncThunk(
  "review/updateReview",
  async ({ reviewId, reviewData }, { rejectWithValue }) => {
    try {
      const response = await reviewService.updateReview(reviewId, reviewData);
      toast.success("Review updated successfully!");
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || "Failed to update review";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const deleteReview = createAsyncThunk(
  "review/deleteReview",
  async (reviewId, { rejectWithValue }) => {
    try {
      await reviewService.deleteReview(reviewId);
      toast.success("Review deleted successfully!");
      return reviewId;
    } catch (error) {
      const message = error.response?.data?.message || "Failed to delete review";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const fetchMovieReviews = createAsyncThunk(
  "review/fetchMovieReviews",
  async ({ movieId, page = 1, limit = 10 }, { rejectWithValue }) => {
    try {
      const response = await reviewService.getMovieReviews(movieId, { page, limit });
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || "Failed to fetch reviews";
      return rejectWithValue(message);
    }
  }
);

export const fetchUserReviews = createAsyncThunk(
  "review/fetchUserReviews",
  async ({ userId, page = 1, limit = 10 }, { rejectWithValue }) => {
    try {
      const response = await reviewService.getUserReviews(userId, { page, limit });
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || "Failed to fetch user reviews";
      return rejectWithValue(message);
    }
  }
);

export const markReviewHelpful = createAsyncThunk(
  "review/markReviewHelpful",
  async (reviewId, { rejectWithValue }) => {
    try {
      const response = await reviewService.markReviewHelpful(reviewId);
      toast.success("Review marked as helpful!");
      return { reviewId, helpfulVotes: response.data.helpfulVotes };
    } catch (error) {
      const message = error.response?.data?.message || "Failed to mark review as helpful";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const flagReview = createAsyncThunk(
  "review/flagReview",
  async ({ reviewId, reason }, { rejectWithValue }) => {
    try {
      await reviewService.flagReview(reviewId, { reason });
      toast.success("Review flagged successfully!");
      return reviewId;
    } catch (error) {
      const message = error.response?.data?.message || "Failed to flag review";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

const reviewSlice = createSlice({
  name: "review",
  initialState,
  reducers: {
    clearCurrentReview: (state) => {
      state.currentReview = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Submit Review
      .addCase(submitReview.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(submitReview.fulfilled, (state, action) => {
        state.isLoading = false;
        state.reviews.unshift(action.payload.review);
      })
      .addCase(submitReview.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Update Review
      .addCase(updateReview.fulfilled, (state, action) => {
        const index = state.reviews.findIndex(review => review._id === action.payload.review._id);
        if (index !== -1) {
          state.reviews[index] = action.payload.review;
        }
        const userIndex = state.userReviews.findIndex(review => review._id === action.payload.review._id);
        if (userIndex !== -1) {
          state.userReviews[userIndex] = action.payload.review;
        }
      })
      // Delete Review
      .addCase(deleteReview.fulfilled, (state, action) => {
        state.reviews = state.reviews.filter(review => review._id !== action.payload);
        state.userReviews = state.userReviews.filter(review => review._id !== action.payload);
      })
      // Fetch Movie Reviews
      .addCase(fetchMovieReviews.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchMovieReviews.fulfilled, (state, action) => {
        state.isLoading = false;
        state.reviews = action.payload.reviews;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchMovieReviews.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Fetch User Reviews
      .addCase(fetchUserReviews.fulfilled, (state, action) => {
        state.userReviews = action.payload.reviews;
      })
      // Mark Review Helpful
      .addCase(markReviewHelpful.fulfilled, (state, action) => {
        const review = state.reviews.find(r => r._id === action.payload.reviewId);
        if (review) {
          review.helpfulVotes = action.payload.helpfulVotes;
        }
      })
      // Flag Review
      .addCase(flagReview.fulfilled, (state, action) => {
        const review = state.reviews.find(r => r._id === action.payload);
        if (review) {
          review.flagged = true;
        }
      });
  },
});

export const { clearCurrentReview, clearError } = reviewSlice.actions;
export default reviewSlice.reducer;
