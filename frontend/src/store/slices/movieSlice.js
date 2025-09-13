import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import movieService from "../../services/movieService";
import { toast } from "react-toastify";

const initialState = {
  movies: [],
  featuredMovies: [],
  trendingMovies: [],
  currentMovie: null,
  isLoading: false,
  error: null,
  pagination: {
    currentPage: 1,
    totalPages: 1,
    totalMovies: 0,
    hasNextPage: false,
    hasPreviousPage: false,
  },
  filters: {
    search: "",
    genre: "",
    year: "",
    director: "",
    minRating: 0,
    maxRating: 5,
    sortBy: "createdAt",
    sortOrder: "desc",
  },
};

// Async thunks
export const fetchMovies = createAsyncThunk(
  "movie/fetchMovies",
  async ({ page = 1, limit = 12, ...filters }, { rejectWithValue }) => {
    try {
      const response = await movieService.getMovies({ page, limit, ...filters });
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || "Failed to fetch movies";
      return rejectWithValue(message);
    }
  }
);

export const fetchFeaturedMovies = createAsyncThunk(
  "movie/fetchFeaturedMovies",
  async (_, { rejectWithValue }) => {
    try {
      const response = await movieService.getFeaturedMovies();
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || "Failed to fetch featured movies";
      return rejectWithValue(message);
    }
  }
);

export const fetchTrendingMovies = createAsyncThunk(
  "movie/fetchTrendingMovies",
  async (_, { rejectWithValue }) => {
    try {
      const response = await movieService.getTrendingMovies();
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || "Failed to fetch trending movies";
      return rejectWithValue(message);
    }
  }
);

export const fetchMovieById = createAsyncThunk(
  "movie/fetchMovieById",
  async (movieId, { rejectWithValue }) => {
    try {
      const response = await movieService.getMovieById(movieId);
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || "Failed to fetch movie";
      return rejectWithValue(message);
    }
  }
);

export const addToWatchlist = createAsyncThunk(
  "movie/addToWatchlist",
  async ({ userId, movieId, priority, notes }, { rejectWithValue }) => {
    try {
      const response = await movieService.addToWatchlist(userId, { movieId, priority, notes });
      toast.success("Added to watchlist!");
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || "Failed to add to watchlist";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const removeFromWatchlist = createAsyncThunk(
  "movie/removeFromWatchlist",
  async ({ userId, movieId }, { rejectWithValue }) => {
    try {
      await movieService.removeFromWatchlist(userId, movieId);
      toast.success("Removed from watchlist!");
      return movieId;
    } catch (error) {
      const message = error.response?.data?.message || "Failed to remove from watchlist";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

const movieSlice = createSlice({
  name: "movie",
  initialState,
  reducers: {
    clearCurrentMovie: (state) => {
      state.currentMovie = null;
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters: (state) => {
      state.filters = initialState.filters;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Movies
      .addCase(fetchMovies.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.isLoading = false;
        state.movies = action.payload.movies;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchMovies.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Fetch Featured Movies
      .addCase(fetchFeaturedMovies.fulfilled, (state, action) => {
        state.featuredMovies = action.payload.movies;
      })
      // Fetch Trending Movies
      .addCase(fetchTrendingMovies.fulfilled, (state, action) => {
        state.trendingMovies = action.payload.movies;
      })
      // Fetch Movie by ID
      .addCase(fetchMovieById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchMovieById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentMovie = action.payload.movie;
      })
      .addCase(fetchMovieById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Add/Remove Watchlist
      .addCase(addToWatchlist.fulfilled, (state) => {
        if (state.currentMovie) {
          state.currentMovie.inWatchlist = true;
        }
      })
      .addCase(removeFromWatchlist.fulfilled, (state) => {
        if (state.currentMovie) {
          state.currentMovie.inWatchlist = false;
        }
      });
  },
});

export const { clearCurrentMovie, setFilters, clearFilters, clearError } = movieSlice.actions;
export default movieSlice.reducer;
