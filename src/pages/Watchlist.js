import React from 'react';
import { useUser } from '../context/UserContext';
import Card from '../components/Card';
import { Link } from 'react-router-dom';

const Watchlist = () => {
  const { watchlist, isLoading } = useUser();

  if (isLoading) {
    return (
      <div className="watchlist-page">
        <div className="loading-spinner" style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div>
            <div className="spinner"></div>
            <p>Loading your watchlist...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="watchlist-page">
      <div className="watchlist-header">
        <h1>My Watchlist</h1>
        <p className="watchlist-count">
          {watchlist.length} {watchlist.length === 1 ? 'movie' : 'movies'} saved
        </p>
      </div>

      <div className="watchlist-content">
        {watchlist.length === 0 ? (
          <div className="empty-watchlist">
            <div className="empty-state">
              <h2>Your watchlist is empty</h2>
              <p>Start adding movies to your watchlist to keep track of what you want to watch!</p>
              <Link to="/" className="btn btn-danger mt-3">
                Browse Movies
              </Link>
            </div>
          </div>
        ) : (
          <div className="watchlist-grid">
            {watchlist.map((movie) => (
              <Card key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Watchlist;
