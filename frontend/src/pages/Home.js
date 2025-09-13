import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { FaStar, FaPlay } from "react-icons/fa";
import { fetchFeaturedMovies, fetchTrendingMovies } from "../store/slices/movieSlice";
import LoadingSpinner from "../components/LoadingSpinner";
import MovieCard from "../components/MovieCard";

const HeroSection = styled.section`
  background: linear-gradient(
    rgba(0, 0, 0, 0.6),
    rgba(0, 0, 0, 0.6)
  ), url("https://unsplash.com/photos/dramatic-ocean-seascape-with-rocky-coastline-at-dusk-rgIHfdb4E08") center/cover;
  height: 70vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: white;
`;

const HeroContent = styled.div`
  max-width: 800px;
  padding: 0 2rem;
`;

const HeroTitle = styled.h1`
  font-size: 3.5rem;
  font-weight: bold;
  margin-bottom: 1rem;
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const HeroSubtitle = styled.p`
  font-size: 1.2rem;
  margin-bottom: 2rem;
  color: var(--text-secondary);
  
  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const HeroButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: var(--gradient-primary);
  color: white;
  padding: 1rem 2rem;
  border-radius: var(--radius-lg);
  text-decoration: none;
  font-weight: 600;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-lg);
  }
`;

const Section = styled.section`
  padding: 4rem 0;
  background: var(--background-color);
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 2rem;
  text-align: center;
  color: var(--text-primary);
`;

const SectionSubtitle = styled.p`
  font-size: 1.1rem;
  color: var(--text-secondary);
  text-align: center;
  margin-bottom: 3rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

const MoviesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
`;

const ViewAllButton = styled(Link)`
  display: inline-block;
  margin: 2rem auto;
  padding: 0.75rem 1.5rem;
  background: transparent;
  border: 2px solid var(--primary-color);
  color: var(--primary-color);
  text-decoration: none;
  border-radius: var(--radius-md);
  font-weight: 600;
  transition: all 0.3s ease;
  text-align: center;
  
  &:hover {
    background: var(--primary-color);
    color: white;
  }
`;

const ViewAllContainer = styled.div`
  text-align: center;
`;

const StatsSection = styled.section`
  background: var(--gradient-surface);
  padding: 4rem 0;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  text-align: center;
`;

const StatCard = styled.div`
  padding: 2rem;
  border-radius: var(--radius-lg);
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
`;

const StatNumber = styled.h3`
  font-size: 3rem;
  font-weight: bold;
  color: var(--primary-color);
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.p`
  color: var(--text-secondary);
  font-size: 1.1rem;
`;

const Home = () => {
  const dispatch = useDispatch();
  const { featuredMovies, trendingMovies, isLoading } = useSelector((state) => state.movie);

  useEffect(() => {
    dispatch(fetchFeaturedMovies());
    dispatch(fetchTrendingMovies());
  }, [dispatch]);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <>
      <HeroSection>
        <HeroContent>
          <HeroTitle>Discover Amazing Movies</HeroTitle>
          <HeroSubtitle>
            Read reviews, rate films, and build your personal watchlist. 
            Join thousands of movie enthusiasts sharing their passion.
          </HeroSubtitle>
          <HeroButton to="/movies">
            <FaPlay />
            Explore Movies
          </HeroButton>
        </HeroContent>
      </HeroSection>

      <Section>
        <Container>
          <SectionTitle>Featured Movies</SectionTitle>
          <SectionSubtitle>
            Hand-picked movies that are currently trending and highly rated by our community
          </SectionSubtitle>
          
          <MoviesGrid>
            {featuredMovies?.slice(0, 6).map((movie) => (
              <MovieCard key={movie._id} movie={movie} />
            ))}
          </MoviesGrid>
          
          <ViewAllContainer>
            <ViewAllButton to="/movies?featured=true">
              View All Featured Movies
            </ViewAllButton>
          </ViewAllContainer>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionTitle>Trending This Week</SectionTitle>
          <SectionSubtitle>
            Movies that are generating buzz and getting lots of attention from reviewers
          </SectionSubtitle>
          
          <MoviesGrid>
            {trendingMovies?.slice(0, 6).map((movie) => (
              <MovieCard key={movie._id} movie={movie} />
            ))}
          </MoviesGrid>
          
          <ViewAllContainer>
            <ViewAllButton to="/movies?trending=true">
              View All Trending Movies
            </ViewAllButton>
          </ViewAllContainer>
        </Container>
      </Section>

      <StatsSection>
        <Container>
          <SectionTitle>Join Our Community</SectionTitle>
          <StatsGrid>
            <StatCard>
              <StatNumber>10K+</StatNumber>
              <StatLabel>Movies Reviewed</StatLabel>
            </StatCard>
            <StatCard>
              <StatNumber>50K+</StatNumber>
              <StatLabel>User Reviews</StatLabel>
            </StatCard>
            <StatCard>
              <StatNumber>5K+</StatNumber>
              <StatLabel>Active Users</StatLabel>
            </StatCard>
            <StatCard>
              <StatNumber>4.8</StatNumber>
              <StatLabel>Average Rating</StatLabel>
            </StatCard>
          </StatsGrid>
        </Container>
      </StatsSection>
    </>
  );
};

export default Home;
