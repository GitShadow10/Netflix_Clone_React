import React, { useState, useEffect } from 'react';
import Card from './Card';

const List = ({ title, fetchFunction }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadMovies = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchFunction();
        setMovies(data);
      } catch (err) {
        console.error(`Error loading movies for ${title}:`, err);
        setError('Failed to load movies');
      } finally {
        setLoading(false);
      }
    };

    loadMovies();
  }, [title, fetchFunction]);

  if (error) {
    return (
      <div className="list-section">
        <h2 className="list-title">{title}</h2>
        <div className="error-message">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="list-section">
      <h2 className="list-title">{title}</h2>
      <div className="list-container">
        {loading ? (
          <div className="loading-spinner">
            <div className="spinner"></div>
            <p>Loading {title}...</p>
          </div>
        ) : movies && movies.length > 0 ? (
          <div className="movies-grid">
            {movies.map((movie) => (
              <Card key={movie.id} movie={movie} />
            ))}
          </div>
        ) : (
          <div className="no-movies">No movies found</div>
        )}
      </div>
    </div>
  );
};

export default List;
