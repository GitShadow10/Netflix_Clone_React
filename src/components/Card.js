import React from 'react';
import { Link } from 'react-router-dom';
import { getPosterUrl } from '../services/tmdbApi';
import { useUser } from '../context/UserContext';

const Card = ({ movie }) => {
  const { toggleWatchlist, isInWatchlist } = useUser();
  const posterUrl = getPosterUrl(movie.poster_path, 'w342');

  return (
    <div className="movie-card">
      <Link to={`/movie/${movie.id}`} className="movie-card__link">
        {posterUrl ? (
          <img
            src={posterUrl}
            alt={movie.title}
            className="movie-card__image"
            onError={(e) => {
              e.target.src =
                'https://via.placeholder.com/342x513?text=No+Image';
            }}
          />
        ) : (
          <div className="movie-card__no-image">
            <p>{movie.title}</p>
          </div>
        )}

        <div className="movie-card__overlay">
          <h3 className="movie-card__title">{movie.title}</h3>
          <div className="movie-card__rating">
            ⭐ {movie.vote_average?.toFixed(1) || 'N/A'} / 10
          </div>
          <p className="movie-card__release">
            {movie.release_date?.split('-')[0] || 'N/A'}
          </p>
        </div>
      </Link>

      <button
        className={`movie-card__watchlist-btn ${
          isInWatchlist(movie.id) ? 'active' : ''
        }`}
        onClick={(e) => {
          e.preventDefault();
          toggleWatchlist(movie);
        }}
        title={isInWatchlist(movie.id) ? 'Remove from watchlist' : 'Add to watchlist'}
      >
        {isInWatchlist(movie.id) ? '✓ In Watchlist' : '+ Watchlist'}
      </button>
    </div>
  );
};

export default Card;
