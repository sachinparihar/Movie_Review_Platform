import api from "./api";

const reviewService = {
  submitReview: async (movieId, reviewData) => {
    return await api.post(`/reviews/movies/${movieId}`, reviewData);
  },

  updateReview: async (reviewId, reviewData) => {
    return await api.put(`/reviews/${reviewId}`, reviewData);
  },

  deleteReview: async (reviewId) => {
    return await api.delete(`/reviews/${reviewId}`);
  },

  getReview: async (reviewId) => {
    return await api.get(`/reviews/${reviewId}`);
  },

  getMovieReviews: async (movieId, params) => {
    return await api.get(`/movies/${movieId}/reviews`, { params });
  },

  getUserReviews: async (userId, params) => {
    return await api.get(`/users/${userId}/reviews`, { params });
  },

  markReviewHelpful: async (reviewId) => {
    return await api.post(`/reviews/${reviewId}/helpful`);
  },

  flagReview: async (reviewId, flagData) => {
    return await api.post(`/reviews/${reviewId}/flag`, flagData);
  },
};

export default reviewService;
