import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { searchMovies } from '../services/tmdbApi';
import Card from '../components/Card';

const Search = () => {
  const { query } = useParams();
  const navigate = useNavigate();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totalResults, setTotalResults] = useState(0);

  useEffect(() => {
    const performSearch = async () => {
      if (!query) {
        navigate('/');
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const data = await searchMovies(query);
        setResults(data.results || []);
        setTotalResults(data.total_results || 0);
      } catch (err) {
        console.error('Search error:', err);
        setError('Failed to search movies. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    performSearch();
  }, [query, navigate]);

  const decodedQuery = decodeURIComponent(query);

  return (
    <div className="search-page">
      <div className="search-header">
        <h1>Search Results</h1>
        <p className="search-query">
          Search: <strong>"{decodedQuery}"</strong>
        </p>
        <p className="search-count">
          Found {totalResults} {totalResults === 1 ? 'result' : 'results'}
        </p>
      </div>

      <div className="search-content">
        {loading ? (
          <div className="loading-spinner" style={{ height: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div>
              <div className="spinner"></div>
              <p>Searching for "{decodedQuery}"...</p>
            </div>
          </div>
        ) : error ? (
          <div className="error-state">
            <h2>Error</h2>
            <p>{error}</p>
          </div>
        ) : results.length === 0 ? (
          <div className="no-results">
            <h2>No movies found</h2>
            <p>Try searching with different keywords</p>
            <button className="btn btn-danger mt-3" onClick={() => navigate('/')}>
              Back to Home
            </button>
          </div>
        ) : (
          <div className="search-results-grid">
            {results.map((movie) => (
              <Card key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;
