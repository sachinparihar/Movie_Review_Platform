import React from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { FaStar, FaCalendar, FaHeart } from "react-icons/fa";

const Card = styled.div`
  background: var(--surface-color);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-md);
  transition: all 0.3s ease;
  position: relative;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-xl);
  }
`;

const MovieImage = styled.div`
  position: relative;
  height: 400px;
  background: ${props => 
    props.posterUrl 
      ? `url(${props.posterUrl}) center/cover` 
      : "var(--gradient-surface)"
  };
  
  &::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      to bottom,
      transparent 0%,
      transparent 60%,
      rgba(0, 0, 0, 0.8) 100%
    );
  }
`;

const WatchlistButton = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: rgba(0, 0, 0, 0.7);
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${props => props.inWatchlist ? "var(--primary-color)" : "white"};
  cursor: pointer;
  transition: all 0.3s ease;
  z-index: 2;
  
  &:hover {
    background: rgba(0, 0, 0, 0.9);
    transform: scale(1.1);
  }
`;

const CardContent = styled.div`
  padding: 1.5rem;
`;

const MovieTitle = styled.h3`
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: var(--text-primary);
  
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const MovieMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
  color: var(--text-secondary);
  font-size: 0.9rem;
`;

const MetaItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
`;

const GenreList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
`;

const GenreTag = styled.span`
  background: rgba(229, 9, 20, 0.2);
  color: var(--primary-color);
  padding: 0.25rem 0.5rem;
  border-radius: var(--radius-sm);
  font-size: 0.8rem;
  font-weight: 500;
`;

const MovieSynopsis = styled.p`
  color: var(--text-secondary);
  font-size: 0.9rem;
  line-height: 1.5;
  
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const Rating = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  color: #ffd700;
  font-weight: 600;
`;

const PlaceholderImage = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-muted);
  font-size: 3rem;
  height: 100%;
  background: var(--gradient-surface);
`;

const MovieCard = ({ movie, onWatchlistToggle }) => {
  const {
    _id,
    title,
    genre,
    releaseYear,
    synopsis,
    posterUrl,
    averageRating,
    totalRatings,
    inWatchlist
  } = movie;

  const handleWatchlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onWatchlistToggle) {
      onWatchlistToggle(_id, !inWatchlist);
    }
  };

  return (
    <Card>
      <Link to={`/movies/${_id}`}>
        <MovieImage posterUrl={posterUrl}>
          {!posterUrl && (
            <PlaceholderImage>
              🎬
            </PlaceholderImage>
          )}
          <WatchlistButton 
            inWatchlist={inWatchlist}
            onClick={handleWatchlistClick}
          >
            <FaHeart />
          </WatchlistButton>
        </MovieImage>
        
        <CardContent>
          <MovieTitle>{title}</MovieTitle>
          
          <MovieMeta>
            <MetaItem>
              <FaCalendar />
              {releaseYear}
            </MetaItem>
            {averageRating > 0 && (
              <MetaItem>
                <Rating>
                  <FaStar />
                  {averageRating.toFixed(1)}
                  <span style={{ color: "var(--text-muted)", marginLeft: "0.25rem" }}>
                    ({totalRatings})
                  </span>
                </Rating>
              </MetaItem>
            )}
          </MovieMeta>
          
          {genre && genre.length > 0 && (
            <GenreList>
              {genre.slice(0, 3).map((g, index) => (
                <GenreTag key={index}>{g}</GenreTag>
              ))}
              {genre.length > 3 && (
                <GenreTag>+{genre.length - 3}</GenreTag>
              )}
            </GenreList>
          )}
          
          {synopsis && (
            <MovieSynopsis>{synopsis}</MovieSynopsis>
          )}
        </CardContent>
      </Link>
    </Card>
  );
};

export default MovieCard;
