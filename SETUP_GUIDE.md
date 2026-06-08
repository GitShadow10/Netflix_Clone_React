# Netflix Clone - React Application

A feature-complete Netflix clone built with React, featuring movie browsing, detailed movie information, trailers, and a persistent watchlist.

## 🚀 Features

- **Homepage with Categories**: Browse Trending, Popular, Top Rated, and Upcoming movies
- **Featured Movie Banner**: Dynamic featured content with description and ratings
- **Movie Cards**: Beautiful movie poster cards with hover effects and quick watchlist access
- **Movie Details Page**: Full movie information including:
  - Backdrop and poster images
  - Title, ratings, release date, runtime
  - Genre badges
  - Synopsis
  - Cast list with profile pictures
  - YouTube trailer embed
  - Similar/Related movies recommendations
- **Watchlist**: Save movies to your watchlist with persistent localStorage storage
- **Search Functionality**: Search for movies by title with real-time results
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Dark Netflix Theme**: Professional dark UI with red accents

## 🛠 Tech Stack

- **Frontend**: React 19, React Router v6, SCSS
- **API**: TMDB (The Movie Database) - Free API for movie data
- **State Management**: React Context API with custom hooks
- **HTTP Client**: Axios for API requests
- **UI Framework**: Bootstrap 5
- **Styling**: SCSS with responsive design

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager
- TMDB API Key (free signup at https://www.themoviedb.org/)

## 🔧 Installation & Setup

### 1. Clone or Extract the Project
```bash
cd netflix_clone
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Get TMDB API Key
1. Visit https://www.themoviedb.org/settings/api
2. Sign up for a free account (if you haven't already)
3. Create an API application to get your API key
4. Copy your API key

### 4. Configure Environment Variables
Create a `.env` file in the project root:
```bash
REACT_APP_TMDB_API_KEY=your_api_key_here
```

Replace `your_api_key_here` with your actual TMDB API key.

### 5. Start Development Server
```bash
npm start
```

The app will open automatically at `http://localhost:3000`

## 📖 Usage

### Browsing Movies
- Visit the homepage to see featured content and movie categories
- Scroll through different category lists
- Click on any movie card to view detailed information

### Adding to Watchlist
- Click the "+ Watchlist" button on any movie card or detail page
- Your watchlist is automatically saved to your browser's localStorage
- Access your watchlist from the navigation menu

### Searching
- Use the search box in the header to find movies by title
- Results display in a grid with same functionality as the homepage

### Viewing Movie Details
- Click on any movie card to view:
  - Full movie information and ratings
  - Cast list with actor images
  - YouTube trailer (click "▶ Watch Trailer" to view)
  - Similar movie recommendations

## 📁 Project Structure

```
src/
├── components/           # Reusable components
│   ├── Header.js        # Navigation header with search
│   ├── HomeBanner.js    # Featured movie banner
│   ├── List.js          # Category list container
│   ├── Card.js          # Individual movie card
│   └── images/          # Component images (Netflix logo)
├── pages/               # Page components
│   ├── Home.js          # Homepage with all categories
│   ├── MovieDetail.js   # Movie details page
│   ├── Watchlist.js     # Watchlist page
│   └── Search.js        # Search results page
├── services/            # API services
│   └── tmdbApi.js       # TMDB API wrapper with axios
├── context/             # React Context
│   └── UserContext.js   # User watchlist/favorites state
├── App.js               # Main app with routing
├── App.scss             # Main styles
├── index.js             # Entry point
├── index.css            # Global styles
└── .env                 # Environment variables (create this)
```

## 🎨 Styling

The application uses a Netflix-inspired dark theme:
- **Primary Color**: #111 (Dark black background)
- **Accent Color**: #e50914 (Netflix red)
- **Text**: White (#fff) on dark background
- **Bootstrap 5**: For responsive grid and utilities

Responsive breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## ⚙️ Configuration

### TMDB API Endpoints Used
- `/trending/movie/week` - Trending movies for featured banner
- `/movie/popular` - Popular movies
- `/movie/top_rated` - Top rated movies
- `/movie/upcoming` - Upcoming movies
- `/movie/{id}` - Movie details with credits and videos
- `/search/movie` - Movie search
- `/genre/movie/list` - Available genres

### LocalStorage Keys
- `netflix_clone_watchlist` - Array of saved movies in watchlist
- `netflix_clone_favorites` - Array of favorited movies (for future use)

## 🚀 Build for Production

```bash
npm run build
```

Creates an optimized production build in the `build/` directory.

## 📝 Available Scripts

- `npm start` - Run development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App (irreversible)

## 🐛 Troubleshooting

### "TMDB API Key not found" Warning
- Make sure `.env` file exists in the project root
- Verify `REACT_APP_TMDB_API_KEY` is set correctly
- Restart the development server after updating `.env`

### Movies Not Loading
- Check that your TMDB API key is valid and active
- Verify internet connection
- Check browser console for error messages
- Make sure REACT_APP_TMDB_API_KEY is properly set in `.env`

### Watchlist Not Persisting
- Check if localStorage is enabled in your browser
- Clear browser cache if having issues
- Check browser DevTools > Application > Storage > LocalStorage

### Port 3000 Already in Use
```bash
npm start -- --port 3001
```

## 🔄 Future Enhancements

- User authentication with Firebase
- Multiple user profiles
- Rating and review system
- Advanced filtering by genre, year, rating
- Favorites/Liked movies tracking
- TV shows integration
- Dark/Light theme toggle
- Recommended for you section
- Viewing history
- Genre-based browsing pages

## 📄 License

This project is for educational purposes. TMDB and movie data are provided by The Movie Database (TMDB).

## 🙏 Credits

- Movie data from [TMDB API](https://www.themoviedb.org/settings/api)
- UI inspired by Netflix
- Built with React and modern web technologies

## 🤝 Contributing

Feel free to fork this project and submit pull requests for improvements!

---

**Happy Watching! 🍿🎬**
