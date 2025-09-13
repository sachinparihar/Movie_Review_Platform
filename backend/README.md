# Movie Review Platform - Backend

A robust Node.js backend API for a movie review platform built with Express.js and MongoDB.

## Features

- **User Authentication**: JWT-based authentication with registration and login
- **Movie Management**: CRUD operations for movies with admin controls
- **Review System**: Users can write, edit, and delete movie reviews
- **Rating System**: Star-based rating system with average calculations
- **Watchlist**: Personal movie watchlist functionality
- **Search & Filter**: Advanced movie search and filtering capabilities
- **User Profiles**: User profile management with review history
- **Admin Panel**: Admin-only movie management features
- **Data Validation**: Comprehensive input validation and error handling
- **Security**: Helmet, CORS, password hashing, and JWT security

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - User logout

### Movies
- `GET /api/movies` - Get all movies (with pagination and filters)
- `GET /api/movies/featured` - Get featured movies
- `GET /api/movies/trending` - Get trending movies
- `GET /api/movies/:id` - Get specific movie with reviews
- `POST /api/movies` - Create movie (Admin only)
- `PUT /api/movies/:id` - Update movie (Admin only)
- `DELETE /api/movies/:id` - Delete movie (Admin only)
- `GET /api/movies/:id/reviews` - Get movie reviews

### Reviews
- `POST /api/reviews/movies/:movieId` - Submit movie review
- `PUT /api/reviews/:id` - Update review
- `DELETE /api/reviews/:id` - Delete review
- `GET /api/reviews/:id` - Get specific review
- `POST /api/reviews/:id/helpful` - Mark review as helpful
- `POST /api/reviews/:id/flag` - Flag inappropriate review

### Users
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update user profile
- `GET /api/users/:id/reviews` - Get user reviews
- `GET /api/users/:id/watchlist` - Get user watchlist
- `POST /api/users/:id/watchlist` - Add movie to watchlist
- `PUT /api/users/:id/watchlist/:movieId` - Update watchlist item
- `DELETE /api/users/:id/watchlist/:movieId` - Remove from watchlist

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file with the following variables:
   ```
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/movie_review_platform
   JWT_SECRET=your_jwt_secret_key_here
   JWT_EXPIRE=7d
   TMDB_API_KEY=your_tmdb_api_key_here
   ```

4. Start MongoDB service

5. Seed the database with sample data:
   ```bash
   npm run seed
   ```

6. Start the development server:
   ```bash
   npm run dev
   ```

## Sample Credentials

After seeding:
- **Admin**: admin@moviereview.com / admin123
- **User**: user@moviereview.com / user123

## Database Schema

### User
- username, email, password (hashed)
- profilePicture, bio, isAdmin
- joinDate, isActive, timestamps

### Movie
- title, genre, releaseYear, director, cast
- synopsis, posterUrl, trailerUrl, duration
- language, country, budget, boxOffice
- averageRating, totalRatings, totalReviews
- tmdbId, imdbId, isActive, addedBy

### Review
- user, movie, rating (1-5), reviewText
- isVerified, helpfulVotes, flaggedBy
- isActive, timestamps

### Watchlist
- user, movie, priority, notes
- isWatched, watchedDate, timestamps

## Technologies Used

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing
- **Morgan** - HTTP request logger
- **Express Validator** - Input validation

## Error Handling

The API implements comprehensive error handling with:
- Custom error middleware
- Validation error formatting
- Mongoose error handling
- JWT error handling
- HTTP status codes

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- CORS configuration
- Helmet security headers
- Input validation and sanitization
- Rate limiting ready
- Admin role protection
