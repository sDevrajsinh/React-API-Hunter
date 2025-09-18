import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Code, Bookmark, Home, Menu, X } from 'lucide-react';
import { useSelector } from 'react-redux';

const Navbar = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const savedApis = useSelector(state => state.api.savedApis);

  const isActive = (path) => {
    return location.pathname === path;
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar navbar-expand-lg sticky-top">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <Code size={24} className="me-2" />
          <span>API Hunter</span>
        </Link>

        <button
          className="navbar-toggler border-0"
          type="button"
          onClick={toggleMenu}
          aria-label="Toggle navigation"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className={`collapse navbar-collapse ${isMenuOpen ? 'show' : ''}`}>
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link
                className={`nav-link d-flex align-items-center ${isActive('/') ? 'active' : ''}`}
                to="/"
                onClick={() => setIsMenuOpen(false)}
              >
                <Home size={18} className="me-1" />
                <span>Home</span>
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link d-flex align-items-center ${isActive('/search') ? 'active' : ''}`}
                to="/search"
                onClick={() => setIsMenuOpen(false)}
              >
                <Search size={18} className="me-1" />
                <span>Search</span>
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link d-flex align-items-center ${isActive('/tester') ? 'active' : ''}`}
                to="/tester"
                onClick={() => setIsMenuOpen(false)}
              >
                <Code size={18} className="me-1" />
                <span>API Tester</span>
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link d-flex align-items-center position-relative ${isActive('/saved') ? 'active' : ''}`}
                to="/saved"
                onClick={() => setIsMenuOpen(false)}
              >
                <Bookmark size={18} className="me-1" />
                <span>Saved APIs</span>
                {savedApis.length > 0 && (
                  <span className="badge bg-primary rounded-pill ms-1" style={{ fontSize: '0.7rem' }}>
                    {savedApis.length}
                  </span>
                )}
              </Link>
            </li>
          </ul>

          <div className="navbar-nav">
            <div className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle d-flex align-items-center"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <div className="rounded-circle bg-primary d-flex align-items-center justify-content-center"
                  style={{ width: '32px', height: '32px' }}>
                  <span className="text-white fw-bold" style={{ fontSize: '0.8rem' }}>
                    {savedApis.length}
                  </span>
                </div>
              </a>
              <ul className="dropdown-menu dropdown-menu-end">
                <li>
                  <h6 className="dropdown-header">Quick Stats</h6>
                </li>
                <li>
                  <span className="dropdown-item-text">
                    <small className="text-muted">Saved APIs: {savedApis.length}</small>
                  </span>
                </li>
                <li><hr className="dropdown-divider" /></li>
                <li>
                  <Link className="dropdown-item" to="/saved">
                    View All Saved APIs
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;