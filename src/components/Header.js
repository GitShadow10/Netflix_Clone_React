import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Header = () => {
  const [searchInput, setSearchInput] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      navigate(`/search/${encodeURIComponent(searchInput.trim())}`);
      setSearchInput('');
    }
  };

  return (
    <header className="topNav">
      <nav className="navbar navbar-expand-md navbar-dark">
        <div className="container-fluid">
          <Link to="/" className="navbar-brand">
            <img
              className="nav__logo"
              src={require('./images/logo.png')}
              alt="Netflix Logo"
              width="150"
            />
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link to="/" className="nav-link">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/watchlist" className="nav-link">
                  My Watchlist
                </Link>
              </li>
            </ul>

            <form className="d-flex gap-2" role="search" onSubmit={handleSearch}>
              <input
                className="form-control form-control-sm"
                type="search"
                placeholder="Search movies..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                aria-label="Search"
              />
              <button
                className="btn btn-outline-danger btn-sm"
                type="submit"
              >
                Search
              </button>
              <select className="form-select form-select-sm" style={{ maxWidth: '120px' }}>
                <option>English</option>
                <option>Hindi</option>
              </select>
            </form>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;