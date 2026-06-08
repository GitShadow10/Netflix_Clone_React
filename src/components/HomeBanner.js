import React, { useState, useEffect } from 'react';
import { fetchTrendingMovies } from '../services/tmdbApi';
import { getBackdropUrl } from '../services/tmdbApi';
import { useUser } from '../context/UserContext';
import { useNavigate } from 'react-router-dom';

const HomeBanner = () => {
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { toggleWatchlist, isInWatchlist } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    const loadFeaturedMovie = async () => {
      try {
        setLoading(true);
        setError(null);
        const trendingMovies = await fetchTrendingMovies();
        if (trendingMovies && trendingMovies.length > 0) {
          // Pick a random movie from top trending
          const randomIndex = Math.floor(Math.random() * Math.min(5, trendingMovies.length));
          setMovie(trendingMovies[randomIndex]);
        }
      } catch (err) {
        console.error('Error loading featured movie:', err);
        setError('Failed to load featured movie');
      } finally {
        setLoading(false);
      }
    };

    loadFeaturedMovie();
  }, []);

  if (loading) {
    return (
      <div className="home-banner">
        <div className="banner-loading">
          <div className="spinner"></div>
          <p>Loading featured content...</p>
        </div>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="home-banner" style={{ backgroundColor: '#111' }}>
        <div className="banner-error">
          <h2>Featured Content</h2>
          <p>{error || 'No featured content available'}</p>
        </div>
      </div>
    );
  }

  const backdropUrl = getBackdropUrl(movie.backdrop_path);
  const synopsis =
    movie.overview && movie.overview.length > 250
      ? movie.overview.substring(0, 250) + '...'
      : movie.overview;

  return (
    <div
      className="home-banner"
      style={{
        backgroundImage: backdropUrl ? `url(${backdropUrl})` : 'none',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="banner-overlay"></div>
      <div className="banner-content">
        <h1 className="banner-title">{movie.title}</h1>
        <p className="banner-synopsis">{synopsis}</p>

        <div className="banner-info">
          <span className="banner-rating">⭐ {movie.vote_average?.toFixed(1)} / 10</span>
          <span className="banner-year">{movie.release_date?.split('-')[0]}</span>
        </div>

        <div className="banner-buttons">
          <button
            className="btn btn-play"
            onClick={() => navigate(`/movie/${movie.id}`)}
          >
            ▶ Play / Details
          </button>
          <button
            className={`btn btn-watchlist ${isInWatchlist(movie.id) ? 'active' : ''}`}
            onClick={() => toggleWatchlist(movie)}
          >
            {isInWatchlist(movie.id) ? '✓ In Watchlist' : '+ Watchlist'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomeBanner;
