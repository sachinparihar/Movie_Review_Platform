#!/bin/bash

echo "🔧 Creating environment configuration files..."

# Backend .env
cat > backend/.env << EOF
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/movie_review_platform
JWT_SECRET=your_super_secret_jwt_key_change_in_production_$(date +%s)
JWT_EXPIRE=7d
TMDB_API_KEY=your_tmdb_api_key_here
EOF

# Frontend .env
cat > frontend/.env << EOF
REACT_APP_API_URL=http://localhost:5000/api
EOF

echo "✅ Environment files created!"
echo ""
echo "📝 Please update the following in backend/.env:"
echo "   - JWT_SECRET: Use a strong secret key for production"
echo "   - TMDB_API_KEY: Get your API key from https://www.themoviedb.org/settings/api"
echo ""
echo "🔒 For production deployment:"
echo "   - Change JWT_SECRET to a secure random string"
echo "   - Update MONGODB_URI to your production database"
echo "   - Set NODE_ENV=production"
echo "   - Update REACT_APP_API_URL to your production API URL"
