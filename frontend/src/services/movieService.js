import api from "./api";

const movieService = {
  getMovies: async (params) => {
    return await api.get("/movies", { params });
  },

  getFeaturedMovies: async () => {
    return await api.get("/movies/featured");
  },

  getTrendingMovies: async () => {
    return await api.get("/movies/trending");
  },

  getMovieById: async (movieId) => {
    return await api.get(`/movies/${movieId}`);
  },

  createMovie: async (movieData) => {
    return await api.post("/movies", movieData);
  },

  updateMovie: async (movieId, movieData) => {
    return await api.put(`/movies/${movieId}`, movieData);
  },

  deleteMovie: async (movieId) => {
    return await api.delete(`/movies/${movieId}`);
  },

  getWatchlist: async (userId, params) => {
    return await api.get(`/users/${userId}/watchlist`, { params });
  },

  addToWatchlist: async (userId, movieData) => {
    return await api.post(`/users/${userId}/watchlist`, movieData);
  },

  removeFromWatchlist: async (userId, movieId) => {
    return await api.delete(`/users/${userId}/watchlist/${movieId}`);
  },

  updateWatchlistItem: async (userId, movieId, updateData) => {
    return await api.put(`/users/${userId}/watchlist/${movieId}`, updateData);
  },
};

export default movieService;
