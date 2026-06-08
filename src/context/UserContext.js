import React, { createContext, useState, useEffect } from 'react';

// Create the context
export const UserContext = createContext();

// Local storage keys
const WATCHLIST_KEY = 'netflix_clone_watchlist';
const FAVORITES_KEY = 'netflix_clone_favorites';

// Provider component
export const UserProvider = ({ children }) => {
  const [watchlist, setWatchlist] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const savedWatchlist = localStorage.getItem(WATCHLIST_KEY);
      const savedFavorites = localStorage.getItem(FAVORITES_KEY);

      if (savedWatchlist) {
        setWatchlist(JSON.parse(savedWatchlist));
      }
      if (savedFavorites) {
        setFavorites(JSON.parse(savedFavorites));
      }
    } catch (error) {
      console.error('Error loading from localStorage:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Save watchlist to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(watchlist));
  }, [watchlist]);

  // Save favorites to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites]);

  // Add movie to watchlist
  const addToWatchlist = (movie) => {
    setWatchlist((prev) => {
      // Avoid duplicates
      if (prev.some((m) => m.id === movie.id)) {
        return prev;
      }
      return [...prev, movie];
    });
  };

  // Remove movie from watchlist
  const removeFromWatchlist = (movieId) => {
    setWatchlist((prev) => prev.filter((m) => m.id !== movieId));
  };

  // Toggle movie in watchlist
  const toggleWatchlist = (movie) => {
    if (isInWatchlist(movie.id)) {
      removeFromWatchlist(movie.id);
    } else {
      addToWatchlist(movie);
    }
  };

  // Check if movie is in watchlist
  const isInWatchlist = (movieId) => {
    return watchlist.some((m) => m.id === movieId);
  };

  // Add movie to favorites
  const addToFavorites = (movie) => {
    setFavorites((prev) => {
      // Avoid duplicates
      if (prev.some((m) => m.id === movie.id)) {
        return prev;
      }
      return [...prev, movie];
    });
  };

  // Remove movie from favorites
  const removeFromFavorites = (movieId) => {
    setFavorites((prev) => prev.filter((m) => m.id !== movieId));
  };

  // Toggle movie in favorites
  const toggleFavorites = (movie) => {
    if (isInFavorites(movie.id)) {
      removeFromFavorites(movie.id);
    } else {
      addToFavorites(movie);
    }
  };

  // Check if movie is in favorites
  const isInFavorites = (movieId) => {
    return favorites.some((m) => m.id === movieId);
  };

  const value = {
    watchlist,
    favorites,
    isLoading,
    addToWatchlist,
    removeFromWatchlist,
    toggleWatchlist,
    isInWatchlist,
    addToFavorites,
    removeFromFavorites,
    toggleFavorites,
    isInFavorites,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

// Custom hook to use the context
export const useUser = () => {
  const context = React.useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
