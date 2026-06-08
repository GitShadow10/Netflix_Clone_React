import React from 'react';
import HomeBanner from '../components/HomeBanner';
import List from '../components/List';
import {
  fetchTrendingMovies,
  fetchPopularMovies,
  fetchTopRatedMovies,
  fetchUpcomingMovies,
} from '../services/tmdbApi';

const Home = () => {
  return (
    <div className="home-page">
      <HomeBanner />

      <div className="home-content">
        <List
          title="Trending Now"
          fetchFunction={() =>
            fetchTrendingMovies().then((movies) => movies.slice(0, 20))
          }
        />

        <List
          title="Popular"
          fetchFunction={() =>
            fetchPopularMovies().then((data) => data.results.slice(0, 20))
          }
        />

        <List
          title="Top Rated"
          fetchFunction={() =>
            fetchTopRatedMovies().then((data) => data.results.slice(0, 20))
          }
        />

        <List
          title="Upcoming"
          fetchFunction={() =>
            fetchUpcomingMovies().then((data) => data.results.slice(0, 20))
          }
        />
      </div>
    </div>
  );
};

export default Home;
