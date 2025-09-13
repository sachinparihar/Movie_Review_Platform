# Movie Review Platform - Frontend

A modern React frontend for the movie review platform built with React, Redux Toolkit, and styled-components.

## Features

- **Responsive Design**: Modern, mobile-first design that works on all devices
- **User Authentication**: Complete registration and login system
- **Movie Discovery**: Browse, search, and filter movies
- **Review System**: Read and write movie reviews with star ratings
- **Watchlist**: Personal movie watchlist functionality
- **User Profiles**: User profile management with review history
- **Real-time Updates**: Live updates using React Query
- **State Management**: Redux Toolkit for predictable state management
- **Modern UI**: Beautiful interface with dark theme and smooth animations

## Technology Stack

- **React 18** - Modern React with hooks and functional components
- **Redux Toolkit** - Efficient Redux development
- **React Router** - Client-side routing
- **React Query** - Server state management and caching
- **Styled Components** - CSS-in-JS styling
- **React Hook Form** - Performant forms with validation
- **React Icons** - Icon library
- **React Toastify** - Toast notifications
- **Axios** - HTTP client for API requests

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.js
│   ├── Footer.js
│   ├── MovieCard.js
│   ├── LoadingSpinner.js
│   └── ProtectedRoute.js
├── pages/              # Page components
│   ├── Home.js
│   ├── Movies.js
│   ├── MovieDetail.js
│   ├── Login.js
│   ├── Register.js
│   ├── Profile.js
│   ├── Watchlist.js
│   └── NotFound.js
├── store/              # Redux store and slices
│   ├── store.js
│   └── slices/
│       ├── authSlice.js
│       ├── movieSlice.js
│       └── reviewSlice.js
├── services/           # API service functions
│   ├── api.js
│   ├── authService.js
│   ├── movieService.js
│   └── reviewService.js
├── styles/             # Global styles and theme
│   └── GlobalStyles.js
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
├── App.js              # Main app component
└── index.js            # Application entry point
```

## Key Components

### Authentication
- JWT-based authentication
- Protected routes for authenticated users
- Automatic token management
- Login/logout functionality

### Movie Features
- Movie browsing with pagination
- Search and filter functionality
- Featured and trending movies
- Detailed movie pages with cast and crew
- Movie ratings and reviews

### User Experience
- Responsive design for all screen sizes
- Loading states and error handling
- Toast notifications for user feedback
- Smooth animations and transitions
- Dark theme optimized for viewing

## API Integration

The frontend communicates with the Node.js backend API:

- **Authentication**: `/api/auth/*`
- **Movies**: `/api/movies/*`
- **Reviews**: `/api/reviews/*`
- **Users**: `/api/users/*`

## Styling

The application uses a modern design system with:

- **Dark Theme**: Optimized for movie viewing experience
- **Responsive Grid**: CSS Grid and Flexbox for layouts
- **CSS Variables**: Consistent theming and easy customization
- **Styled Components**: Component-scoped styling
- **Animation**: Smooth transitions and micro-interactions

## Installation & Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file:
   ```
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. Start the development server:
   ```bash
   npm start
   ```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App

## Environment Variables

- `REACT_APP_API_URL` - Backend API base URL (default: http://localhost:5000/api)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimizations

- Code splitting with React Router
- Lazy loading of components
- Image optimization
- Bundle size optimization
- Efficient re-rendering with React.memo

## Future Enhancements

- Movie trailer integration
- Advanced search filters
- Social features (follow users, see their reviews)
- Real-time notifications
- Offline support with service workers
- Progressive Web App (PWA) features
