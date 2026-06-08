import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchMovieById, getBackdropUrl, getPosterUrl } from '../services/tmdbApi';
import { useUser } from '../context/UserContext';
import Card from '../components/Card';

const MovieDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toggleWatchlist, isInWatchlist } = useUser();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadMovieDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        const movieData = await fetchMovieById(id);
        setMovie(movieData);
      } catch (err) {
        console.error('Error loading movie details:', err);
        setError('Failed to load movie details');
      } finally {
        setLoading(false);
      }
    };

    loadMovieDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="movie-detail-page">
        <div className="loading-spinner" style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div>
            <div className="spinner"></div>
            <p>Loading movie details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="movie-detail-page">
        <div style={{ padding: '40px', textAlign: 'center' }}>
          <h2>{error || 'Movie not found'}</h2>
          <button className="btn btn-danger mt-3" onClick={() => navigate('/')}>
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const backdropUrl = getBackdropUrl(movie.backdrop_path);
  const posterUrl = getPosterUrl(movie.poster_path);

  // Get trailer video
  const trailer = movie.videos?.results?.find(
    (video) => video.type === 'Trailer' && video.site === 'YouTube'
  );

  // Get cast (top 8)
  const cast = movie.credits?.cast?.slice(0, 8) || [];

  // Get similar movies (first 12)
  const similarMovies = movie.similar?.results?.slice(0, 12) || [];

  return (
    <div className="movie-detail-page">
      {/* Backdrop with overlay */}
      <div
        className="detail-backdrop"
        style={{
          backgroundImage: backdropUrl ? `url(${backdropUrl})` : 'none',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="detail-backdrop-overlay"></div>
        <button
          className="btn btn-back"
          onClick={() => navigate(-1)}
          title="Go back"
        >
          ← Back
        </button>
      </div>

      {/* Main content */}
      <div className="detail-content">
        <div className="detail-container">
          {/* Left column - Poster and buttons */}
          <div className="detail-poster-section">
            {posterUrl ? (
              <img src={posterUrl} alt={movie.title} className="detail-poster" />
            ) : (
              <div className="detail-poster-placeholder">
                <p>No image available</p>
              </div>
            )}

            <div className="detail-actions">
              {trailer && (
                <a
                  href={`https://www.youtube.com/watch?v=${trailer.key}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-play-trailer"
                >
                  ▶ Watch Trailer
                </a>
              )}
              <button
                className={`btn btn-watchlist-detail ${isInWatchlist(movie.id) ? 'active' : ''}`}
                onClick={() => toggleWatchlist(movie)}
              >
                {isInWatchlist(movie.id) ? '✓ In Watchlist' : '+ Add to Watchlist'}
              </button>
            </div>
          </div>

          {/* Right column - Details */}
          <div className="detail-info-section">
            <h1 className="detail-title">{movie.title}</h1>

            <div className="detail-meta">
              <span className="detail-rating">⭐ {movie.vote_average?.toFixed(1)} / 10</span>
              <span className="detail-year">{movie.release_date?.split('-')[0]}</span>
              <span className="detail-runtime">
                {movie.runtime ? `${movie.runtime} minutes` : 'N/A'}
              </span>
            </div>

            {/* Genres */}
            {movie.genres && movie.genres.length > 0 && (
              <div className="detail-genres">
                <strong>Genres:</strong>
                <div className="genres-list">
                  {movie.genres.map((genre) => (
                    <span key={genre.id} className="genre-badge">
                      {genre.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Overview */}
            <div className="detail-overview">
              <h3>Overview</h3>
              <p>{movie.overview || 'No overview available'}</p>
            </div>

            {/* Additional info */}
            <div className="detail-extra-info">
              <div>
                <strong>Status:</strong> {movie.status || 'N/A'}
              </div>
              <div>
                <strong>Budget:</strong>{' '}
                {movie.budget ? `$${(movie.budget / 1000000).toFixed(1)}M` : 'N/A'}
              </div>
              <div>
                <strong>Revenue:</strong>{' '}
                {movie.revenue ? `$${(movie.revenue / 1000000).toFixed(1)}M` : 'N/A'}
              </div>
            </div>
          </div>
        </div>

        {/* Cast section */}
        {cast.length > 0 && (
          <div className="detail-cast-section">
            <h3 className="section-title">Cast</h3>
            <div className="cast-grid">
              {cast.map((actor) => (
                <div key={actor.id} className="cast-card">
                  {actor.profile_path ? (
                    <img
                      src={getPosterUrl(actor.profile_path, 'w185')}
                      alt={actor.name}
                      className="cast-image"
                    />
                  ) : (
                    <div className="cast-image-placeholder">No image</div>
                  )}
                  <p className="cast-name">{actor.name}</p>
                  <p className="cast-character">{actor.character || 'N/A'}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Similar movies section */}
        {similarMovies.length > 0 && (
          <div className="detail-similar-section">
            <h3 className="section-title">Similar Movies</h3>
            <div className="similar-grid">
              {similarMovies.map((similarMovie) => (
                <Card key={similarMovie.id} movie={similarMovie} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieDetail;
