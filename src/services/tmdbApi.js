import axios from 'axios';

// TMDB API Configuration
const TMDB_API_KEY = process.env.REACT_APP_TMDB_API_KEY;
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p';

if (!TMDB_API_KEY) {
  console.warn(
    'TMDB API Key not found. Please add REACT_APP_TMDB_API_KEY to your .env file. ' +
    'Get a free API key at https://www.themoviedb.org/settings/api'
  );
}

// Create axios instance with TMDB API
const tmdbAxios = axios.create({
  baseURL: TMDB_BASE_URL,
  params: {
    api_key: TMDB_API_KEY,
  },
});

// Helper functions to construct image URLs
export const getPosterUrl = (posterPath, width = 'w500') => {
  if (!posterPath) return null;
  return `${TMDB_IMAGE_BASE}/${width}${posterPath}`;
};

export const getBackdropUrl = (backdropPath, width = 'w1280') => {
  if (!backdropPath) return null;
  return `${TMDB_IMAGE_BASE}/${width}${backdropPath}`;
};

// Fetch trending movies for the week
export const fetchTrendingMovies = async () => {
  try {
    const response = await tmdbAxios.get('/trending/movie/week');
    return response.data.results;
  } catch (error) {
    console.error('Error fetching trending movies:', error);
    throw error;
  }
};

// Fetch popular movies
export const fetchPopularMovies = async (page = 1) => {
  try {
    const response = await tmdbAxios.get('/movie/popular', {
      params: { page },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching popular movies:', error);
    throw error;
  }
};

// Fetch top rated movies
export const fetchTopRatedMovies = async (page = 1) => {
  try {
    const response = await tmdbAxios.get('/movie/top_rated', {
      params: { page },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching top rated movies:', error);
    throw error;
  }
};

// Fetch upcoming movies
export const fetchUpcomingMovies = async (page = 1) => {
  try {
    const response = await tmdbAxios.get('/movie/upcoming', {
      params: { page },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching upcoming movies:', error);
    throw error;
  }
};

// Fetch now playing movies
export const fetchNowPlayingMovies = async (page = 1) => {
  try {
    const response = await tmdbAxios.get('/movie/now_playing', {
      params: { page },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching now playing movies:', error);
    throw error;
  }
};

// Fetch movie details by ID
export const fetchMovieById = async (movieId) => {
  try {
    const response = await tmdbAxios.get(`/movie/${movieId}`, {
      params: {
        append_to_response: 'credits,videos,similar,recommendations',
      },
    });
    return response.data;
  } catch (error) {
    console.error(`Error fetching movie ${movieId}:`, error);
    throw error;
  }
};

// Search movies
export const searchMovies = async (query, page = 1) => {
  try {
    const response = await tmdbAxios.get('/search/movie', {
      params: {
        query,
        page,
        include_adult: false,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error searching movies:', error);
    throw error;
  }
};

// Fetch movies by genre
export const fetchMoviesByGenre = async (genreId, page = 1) => {
  try {
    const response = await tmdbAxios.get('/discover/movie', {
      params: {
        with_genres: genreId,
        page,
        sort_by: 'popularity.desc',
      },
    });
    return response.data;
  } catch (error) {
    console.error(`Error fetching movies for genre ${genreId}:`, error);
    throw error;
  }
};

// Fetch all genres
export const fetchGenres = async () => {
  try {
    const response = await tmdbAxios.get('/genre/movie/list');
    return response.data.genres;
  } catch (error) {
    console.error('Error fetching genres:', error);
    throw error;
  }
};

// Fetch cast details for a movie
export const fetchMovieCredits = async (movieId) => {
  try {
    const response = await tmdbAxios.get(`/movie/${movieId}/credits`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching credits for movie ${movieId}:`, error);
    throw error;
  }
};

// Fetch videos (trailers, teasers) for a movie
export const fetchMovieVideos = async (movieId) => {
  try {
    const response = await tmdbAxios.get(`/movie/${movieId}/videos`);
    return response.data.results;
  } catch (error) {
    console.error(`Error fetching videos for movie ${movieId}:`, error);
    throw error;
  }
};

// Fetch similar movies
export const fetchSimilarMovies = async (movieId, page = 1) => {
  try {
    const response = await tmdbAxios.get(`/movie/${movieId}/similar`, {
      params: { page },
    });
    return response.data;
  } catch (error) {
    console.error(`Error fetching similar movies for ${movieId}:`, error);
    throw error;
  }
};

// Fetch movie recommendations
export const fetchMovieRecommendations = async (movieId, page = 1) => {
  try {
    const response = await tmdbAxios.get(`/movie/${movieId}/recommendations`, {
      params: { page },
    });
    return response.data;
  } catch (error) {
    console.error(`Error fetching recommendations for movie ${movieId}:`, error);
    throw error;
  }
};

export default tmdbAxios;
