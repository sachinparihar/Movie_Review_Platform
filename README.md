# Movie Review Platform

A full-stack web application for movie reviews and ratings built with React and Node.js. Users can browse movies, read and write reviews, rate films, and maintain personal watchlists.


## 🎬 Features

### Frontend (React)
- **Responsive UI** with modern dark theme design
- **Home page** with featured movies and trending films
- **Movie listing** page with search and filter functionality
- **Individual movie pages** with details, trailers, cast, and reviews
- **User profile** pages with review history and watchlist
- **Review submission** forms with star ratings and text reviews
- **Movie watchlist** functionality with priority settings
- **State management** using Redux Toolkit
- **React Router** for navigation
- **Error handling** and loading states
- **Toast notifications** for user feedback

### Backend (Node.js/Express)
- **RESTful API** with comprehensive endpoints
- **User authentication** using JWT tokens
- **MongoDB database** with Mongoose ODM
- **Data validation** and error handling
- **Password hashing** with bcrypt
- **CORS and security** middleware
- **Pagination** for large datasets
- **Average rating** calculations
- **Admin controls** for movie management

## 🚀 Technology Stack

### Frontend
- **React 18** - Modern React with hooks
- **Redux Toolkit** - State management
- **React Router** - Client-side routing
- **React Query** - Server state management
- **Styled Components** - CSS-in-JS styling
- **React Hook Form** - Form handling
- **Axios** - HTTP client
- **React Icons** - Icon library
- **React Toastify** - Notifications

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication tokens
- **bcrypt** - Password hashing
- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing
- **Morgan** - HTTP request logging
- **Express Validator** - Input validation

## 📁 Project Structure

```
Movie_Review_Platform/
├── backend/                 # Node.js/Express API
│   ├── config/             # Database configuration
│   ├── controllers/        # Route controllers
│   ├── middleware/         # Custom middleware
│   ├── models/            # Mongoose models
│   ├── routes/            # API routes
│   ├── utils/             # Utility functions
│   ├── server.js          # Server entry point
│   ├── seed.js            # Database seeding
│   └── package.json
├── frontend/               # React application
│   ├── public/            # Static files
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── store/         # Redux store
│   │   ├── services/      # API services
│   │   ├── styles/        # Global styles
│   │   ├── App.js         # Main app component
│   │   └── index.js       # Entry point
│   └── package.json
└── README.md
```

## 🗄️ Database Schema

### Users
- username, email, password (hashed)
- profilePicture, bio, isAdmin
- joinDate, isActive

### Movies
- title, genre, releaseYear, director, cast
- synopsis, posterUrl, trailerUrl, duration
- language, country, budget, boxOffice
- averageRating, totalRatings, totalReviews
- tmdbId, imdbId, addedBy

### Reviews
- user, movie, rating (1-5 stars), reviewText
- isVerified, helpfulVotes, flaggedBy
- isActive, timestamps

### Watchlist
- user, movie, priority, notes
- isWatched, watchedDate

## 🔧 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (v4 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/movie_review_platform
   JWT_SECRET=your_jwt_secret_key_here
   JWT_EXPIRE=7d
   TMDB_API_KEY=your_tmdb_api_key_here
   ```

4. Start MongoDB service

5. Seed the database:
   ```bash
   npm run seed
   ```

6. Start the development server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file:
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. Start the development server:
   ```bash
   npm start
   ```

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - User logout

### Movies
- `GET /api/movies` - Get all movies (with pagination/filters)
- `GET /api/movies/featured` - Get featured movies
- `GET /api/movies/trending` - Get trending movies
- `GET /api/movies/:id` - Get specific movie
- `POST /api/movies` - Create movie (Admin only)
- `PUT /api/movies/:id` - Update movie (Admin only)
- `DELETE /api/movies/:id` - Delete movie (Admin only)

### Reviews
- `POST /api/reviews/movies/:movieId` - Submit review
- `PUT /api/reviews/:id` - Update review
- `DELETE /api/reviews/:id` - Delete review
- `GET /api/movies/:id/reviews` - Get movie reviews

### Users & Watchlist
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update user profile
- `GET /api/users/:id/reviews` - Get user reviews
- `GET /api/users/:id/watchlist` - Get user watchlist
- `POST /api/users/:id/watchlist` - Add to watchlist
- `DELETE /api/users/:id/watchlist/:movieId` - Remove from watchlist

## 👤 Default Credentials

After running the seed script:
- **Admin**: admin@moviereview.com / admin123
- **User**: user@moviereview.com / user123

## 🔒 Security Features

- Password hashing with bcrypt (12 rounds)
- JWT token authentication
- CORS configuration
- Helmet security headers
- Input validation and sanitization
- Protected admin routes
- SQL injection prevention
- XSS protection

## 📱 Responsive Design

- Mobile-first approach
- Tablet and desktop optimization
- Touch-friendly interface
- Optimized images and assets
- Fast loading times

## ⚡ Performance Optimizations

- Database indexing
- Pagination for large datasets
- Image optimization
- Code splitting
- Lazy loading
- Efficient re-rendering
- API response caching

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## 📦 Deployment

### Backend Deployment
- Configure production environment variables
- Set up MongoDB Atlas or production database
- Deploy to services like Heroku, Railway, or DigitalOcean

### Frontend Deployment
- Build the production bundle: `npm run build`
- Deploy to services like Netlify, Vercel, or AWS S3

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am "Add new feature"`
4. Push to the branch: `git push origin feature/new-feature`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🚀 Future Enhancements

- [ ] Movie recommendation system based on user ratings
- [ ] Social features (follow users, see their reviews)
- [ ] Advanced search with multiple filters
- [ ] Movie trailer integration
- [ ] Admin dashboard for managing movies and users
- [ ] Real-time notifications for new reviews
- [ ] Progressive Web App (PWA) features
- [ ] Integration with TMDB API for movie data
- [ ] Advanced analytics and reporting
- [ ] Email notifications
- [ ] Multi-language support

## 🐛 Known Issues

- Frontend components are basic implementations and need enhancement
- TMDB API integration not yet implemented
- Email verification system not implemented
- Advanced search filters need implementation

## 📧 Support

For support, email support@moviereview.com or create an issue in the repository.

---

**Made with ❤️ by the Movie Review Platform Team**
