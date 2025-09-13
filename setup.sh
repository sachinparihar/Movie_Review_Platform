#!/bin/bash

echo "🎬 Movie Review Platform Setup Script"
echo "===================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if MongoDB is running
if ! command -v mongod &> /dev/null; then
    echo "⚠️  MongoDB is not installed. Please install MongoDB first."
    echo "Visit: https://docs.mongodb.com/manual/installation/"
fi

echo "📦 Installing backend dependencies..."
cd backend
npm install

echo "🗄️  Setting up database..."
if command -v mongod &> /dev/null; then
    echo "Starting MongoDB (if not already running)..."
    # Check if MongoDB is already running
    if ! pgrep -x "mongod" > /dev/null; then
        echo "Starting MongoDB service..."
        sudo systemctl start mongod || mongod --fork --logpath /var/log/mongodb.log
    fi
    
    echo "Seeding database with sample data..."
    npm run seed
else
    echo "⚠️  MongoDB not found. Please start MongoDB manually and run: npm run seed"
fi

echo "📦 Installing frontend dependencies..."
cd ../frontend
npm install

echo "✅ Setup complete!"
echo ""
echo "🚀 To start the application:"
echo "1. Start the backend: cd backend && npm run dev"
echo "2. Start the frontend: cd frontend && npm start"
echo ""
echo "📱 The application will be available at:"
echo "   Frontend: http://localhost:3000"
echo "   Backend API: http://localhost:5000"
echo ""
echo "👤 Default credentials:"
echo "   Admin: admin@moviereview.com / admin123"
echo "   User: user@moviereview.com / user123"
echo ""
echo "Happy movie reviewing! 🍿"
