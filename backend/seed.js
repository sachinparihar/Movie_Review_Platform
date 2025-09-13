const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");

dotenv.config();

const User = require("./models/User");
const Movie = require("./models/Movie");
const Review = require("./models/Review");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("MongoDB Connected");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    await connectDB();

    await User.deleteMany({});
    await Movie.deleteMany({});
    await Review.deleteMany({});

    console.log("Existing data cleared");

    const adminUser = await User.create({
      username: "admin",
      email: "admin@moviereview.com",
      password: "admin123",
      isAdmin: true,
      bio: "Movie Review Platform Administrator"
    });

    const regularUser = await User.create({
      username: "moviefan",
      email: "user@moviereview.com",
      password: "user123",
      bio: "Passionate movie enthusiast"
    });

    const sampleMovies = [
      {
        title: "The Shawshank Redemption",
        genre: ["Drama"],
        releaseYear: 1994,
        director: "Frank Darabont",
        cast: [
          { name: "Tim Robbins", character: "Andy Dufresne" },
          { name: "Morgan Freeman", character: "Ellis Boyd \"Red\" Redding" }
        ],
        synopsis: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
        duration: 142,
        language: "English",
        country: "USA",
        posterUrl: "https://example.com/shawshank.jpg",
        addedBy: adminUser._id
      },
      {
        title: "The Godfather",
        genre: ["Crime", "Drama"],
        releaseYear: 1972,
        director: "Francis Ford Coppola",
        cast: [
          { name: "Marlon Brando", character: "Vito Corleone" },
          { name: "Al Pacino", character: "Michael Corleone" }
        ],
        synopsis: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
        duration: 175,
        language: "English",
        country: "USA",
        posterUrl: "https://example.com/godfather.jpg",
        addedBy: adminUser._id
      },
      {
        title: "The Dark Knight",
        genre: ["Action", "Crime", "Drama"],
        releaseYear: 2008,
        director: "Christopher Nolan",
        cast: [
          { name: "Christian Bale", character: "Bruce Wayne / Batman" },
          { name: "Heath Ledger", character: "Joker" }
        ],
        synopsis: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests.",
        duration: 152,
        language: "English",
        country: "USA",
        posterUrl: "https://example.com/darkknight.jpg",
        addedBy: adminUser._id
      },
      {
        title: "Pulp Fiction",
        genre: ["Crime", "Drama"],
        releaseYear: 1994,
        director: "Quentin Tarantino",
        cast: [
          { name: "John Travolta", character: "Vincent Vega" },
          { name: "Samuel L. Jackson", character: "Jules Winnfield" }
        ],
        synopsis: "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.",
        duration: 154,
        language: "English",
        country: "USA",
        posterUrl: "https://example.com/pulpfiction.jpg",
        addedBy: adminUser._id
      },
      {
        title: "Inception",
        genre: ["Action", "Sci-Fi", "Thriller"],
        releaseYear: 2010,
        director: "Christopher Nolan",
        cast: [
          { name: "Leonardo DiCaprio", character: "Dom Cobb" },
          { name: "Marion Cotillard", character: "Mal" }
        ],
        synopsis: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
        duration: 148,
        language: "English",
        country: "USA",
        posterUrl: "https://example.com/inception.jpg",
        addedBy: adminUser._id
      }
    ];

    const createdMovies = await Movie.insertMany(sampleMovies);
    console.log(`${createdMovies.length} movies created`);

    const sampleReviews = [
      {
        user: regularUser._id,
        movie: createdMovies[0]._id,
        rating: 5,
        reviewText: "One of the greatest films ever made. The storytelling is exceptional and the performances are outstanding."
      },
      {
        user: regularUser._id,
        movie: createdMovies[1]._id,
        rating: 5,
        reviewText: "A masterpiece of cinema. Marlon Brando delivers an iconic performance that defines the crime genre."
      },
      {
        user: regularUser._id,
        movie: createdMovies[2]._id,
        rating: 4,
        reviewText: "Heath Ledger Joker Joker is unforgettable. This film redefined superhero movies forever."
      }
    ];

    await Review.insertMany(sampleReviews);
    console.log(`${sampleReviews.length} reviews created`);

    for (const movie of createdMovies) {
      await movie.updateRating();
    }

    console.log("Sample data seeded successfully!");
    console.log("Admin credentials: admin@moviereview.com / admin123");
    console.log("User credentials: user@moviereview.com / user123");

    process.exit(0);
  } catch (error) {
    console.error("Error seeding data:", error);
    process.exit(1);
  }
};

seedData();
