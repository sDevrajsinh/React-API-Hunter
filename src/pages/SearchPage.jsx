import React, { useState, useEffect } from 'react';
import { Search, X, ExternalLink, Star, Clock, Globe } from 'lucide-react';

// Mock API data for demonstration
const mockApiData = [
  {
    id: 1,
    name: "Weather API",
    description: "Get current weather conditions and forecasts for any location worldwide",
    category: "Weather",
    rating: 4.5,
    price: "Free",
    url: "https://api.weather.com"
  },
  {
    id: 2,
    name: "Payment Gateway",
    description: "Secure payment processing for online transactions and e-commerce",
    category: "Finance",
    rating: 4.8,
    price: "$0.05/transaction",
    url: "https://api.payments.com"
  },
  {
    id: 3,
    name: "Social Media Analytics",
    description: "Track engagement, followers, and performance across social platforms",
    category: "Analytics",
    rating: 4.2,
    price: "$29/month",
    url: "https://api.socialanalytics.com"
  },
  {
    id: 4,
    name: "Image Recognition",
    description: "AI-powered image analysis and object detection capabilities",
    category: "AI/ML",
    rating: 4.6,
    price: "$0.10/request",
    url: "https://api.imageai.com"
  },
  {
    id: 5,
    name: "Email Marketing",
    description: "Send automated emails, newsletters, and marketing campaigns",
    category: "Marketing",
    rating: 4.3,
    price: "$19/month",
    url: "https://api.emailmarketing.com"
  },
  {
    id: 6,
    name: "Maps & Geocoding",
    description: "Location services, mapping, and address geocoding functionality",
    category: "Location",
    rating: 4.7,
    price: "$0.02/request",
    url: "https://api.maps.com"
  },
  {
    id: 7,
    name: "SMS Gateway",
    description: "Send SMS messages and notifications to mobile devices globally",
    category: "Communication",
    rating: 4.4,
    price: "$0.05/SMS",
    url: "https://api.sms.com"
  },
  {
    id: 8,
    name: "Currency Exchange",
    description: "Real-time currency conversion rates and historical data",
    category: "Finance",
    rating: 4.5,
    price: "Free",
    url: "https://api.currency.com"
  }
];

// ApiCard Component
const ApiCard = ({ api }) => {
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} size={16} className="text-warning" fill="currentColor" />);
    }

    if (hasHalfStar) {
      stars.push(<Star key="half" size={16} className="text-warning" fill="currentColor" style={{ clipPath: 'inset(0 50% 0 0)' }} />);
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<Star key={`empty-${i}`} size={16} className="text-muted" />);
    }

    return stars;
  };

  return (
    <div className="card h-100 shadow-sm border-0">
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <h5 className="card-title mb-0">{api.name}</h5>
          <span className="badge bg-primary rounded-pill">{api.category}</span>
        </div>

        <p className="card-text text-muted flex-grow-1">{api.description}</p>

        <div className="d-flex align-items-center mb-2">
          <div className="d-flex align-items-center me-3">
            {renderStars(api.rating)}
            <span className="ms-2 small text-muted">{api.rating}</span>
          </div>
          <span className="text-success fw-bold">{api.price}</span>
        </div>

        <div className="d-flex gap-2 mt-auto">
          <button className="btn btn-outline-primary btn-sm flex-grow-1">
            <Globe size={14} className="me-1" />
            View Details
          </button>
          <button className="btn btn-primary btn-sm">
            <ExternalLink size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

// Main Search Page Component
const SearchPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [recentSearches, setRecentSearches] = useState(['weather', 'payment', 'maps']);
  const [userPreferences] = useState({ resultsPerPage: 6 });

  const resultsPerPage = userPreferences.resultsPerPage || 6;
  const totalPages = Math.ceil(searchResults.length / resultsPerPage);
  const paginatedResults = searchResults.slice(
    (currentPage - 1) * resultsPerPage,
    currentPage * resultsPerPage
  );

  // Mock search function
  const searchApis = async (query) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const filtered = mockApiData.filter(api =>
          api.name.toLowerCase().includes(query.toLowerCase()) ||
          api.description.toLowerCase().includes(query.toLowerCase()) ||
          api.category.toLowerCase().includes(query.toLowerCase())
        );
        resolve(filtered);
      }, 800);
    });
  };

  const handleSearch = async () => {
    if (!searchTerm.trim()) return;

    setLoading(true);
    setCurrentPage(1);
    try {
      const results = await searchApis(searchTerm);
      setSearchResults(results || []);

      // Add to recent searches
      const newRecentSearches = [searchTerm, ...recentSearches.filter(term => term !== searchTerm)].slice(0, 5);
      setRecentSearches(newRecentSearches);
    } catch (error) {
      console.error('Error searching APIs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRecentSearchClick = (term) => {
    setSearchTerm(term);
    setCurrentPage(1);

    // Trigger search after setting the term
    setTimeout(() => {
      searchApis(term).then(results => {
        setSearchResults(results || []);
      });
    }, 0);
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    setSearchResults([]);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSearch();
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
  };

  return (
    <div className="min-vh-100 bg-light">
      <div className="container py-5">
        <div className="row mb-4">
          <div className="col-12">
            <div className="text-center mb-4">
              <h1 className="display-4 fw-bold text-primary mb-2">API Marketplace</h1>
              <p className="lead text-muted">Discover and integrate powerful APIs for your applications</p>
            </div>

            <form onSubmit={handleSubmit} className="mb-4">
              <div className="row justify-content-center">
                <div className="col-lg-8">
                  <div className="input-group shadow-sm">
                    <input
                      type="text"
                      className="form-control form-control-lg border-0"
                      placeholder="Search for APIs... (try 'weather', 'payment', or 'maps')"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <button className="btn btn-primary btn-lg px-4" type="submit" disabled={loading}>
                      {loading ? (
                        <div className="spinner-border spinner-border-sm me-2" role="status">
                          <span className="visually-hidden">Loading...</span>
                        </div>
                      ) : (
                        <Search size={20} className="me-2" />
                      )}
                      Search
                    </button>
                  </div>
                </div>
              </div>
            </form>

            {recentSearches.length > 0 && (
              <div className="row justify-content-center">
                <div className="col-lg-8">
                  <div className="bg-white rounded-3 p-3 shadow-sm">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <h6 className="mb-0 text-muted">
                        <Clock size={16} className="me-1" />
                        Recent Searches
                      </h6>
                      <button
                        className="btn btn-sm btn-link text-decoration-none p-0"
                        onClick={clearRecentSearches}
                      >
                        <X size={16} />
                      </button>
                    </div>
                    <div className="d-flex flex-wrap gap-2">
                      {recentSearches.map((term, index) => (
                        <button
                          key={index}
                          className="btn btn-sm btn-outline-secondary rounded-pill"
                          onClick={() => handleRecentSearchClick(term)}
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="row">
          <div className="col-12">
            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary mb-3" style={{ width: '3rem', height: '3rem' }} role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <h5 className="text-muted">Searching APIs...</h5>
                <p className="text-muted">Finding the perfect APIs for your needs</p>
              </div>
            ) : (
              <>
                {searchResults.length > 0 ? (
                  <div className="search-results">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <h4 className="mb-0">
                        <span className="badge bg-success me-2">{searchResults.length}</span>
                        APIs found for "{searchTerm}"
                      </h4>
                      <button className="btn btn-outline-secondary btn-sm" onClick={handleClearFilters}>
                        <X size={16} className="me-1" />
                        Clear
                      </button>
                    </div>

                    <div className="row g-4">
                      {paginatedResults.map((api) => (
                        <div className="col-md-6 col-lg-4" key={api.id}>
                          <ApiCard api={api} />
                        </div>
                      ))}
                    </div>

                    {totalPages > 1 && (
                      <nav className="mt-5">
                        <ul className="pagination justify-content-center">
                          <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                            <button
                              className="page-link"
                              onClick={() => handlePageChange(currentPage - 1)}
                              disabled={currentPage === 1}
                            >
                              Previous
                            </button>
                          </li>
                          {[...Array(totalPages)].map((_, index) => (
                            <li key={index} className={`page-item ${currentPage === index + 1 ? 'active' : ''}`}>
                              <button
                                className="page-link"
                                onClick={() => handlePageChange(index + 1)}
                              >
                                {index + 1}
                              </button>
                            </li>
                          ))}
                          <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                            <button
                              className="page-link"
                              onClick={() => handlePageChange(currentPage + 1)}
                              disabled={currentPage === totalPages}
                            >
                              Next
                            </button>
                          </li>
                        </ul>
                      </nav>
                    )}
                  </div>
                ) : (
                  searchTerm ? (
                    <div className="text-center py-5">
                      <div className="bg-white rounded-3 p-5 shadow-sm">
                        <Search size={48} className="text-muted mb-3" />
                        <h5 className="mb-3">No APIs found</h5>
                        <p className="text-muted mb-4">
                          No APIs found matching "<strong>{searchTerm}</strong>".
                          Try different keywords or browse our categories.
                        </p>
                        <button className="btn btn-primary" onClick={handleClearFilters}>
                          Clear search
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-5">
                      <div className="bg-white rounded-3 p-5 shadow-sm">
                        <Search size={48} className="text-primary mb-3" />
                        <h5 className="mb-3">Discover Amazing APIs</h5>
                        <p className="text-muted mb-4">
                          Use the search box above to find APIs for your next project.
                          Try searching for "weather", "payment", or "maps".
                        </p>
                        <div className="row g-3 justify-content-center">
                          <div className="col-auto">
                            <button
                              className="btn btn-outline-primary"
                              onClick={() => handleRecentSearchClick('weather')}
                            >
                              Weather APIs
                            </button>
                          </div>
                          <div className="col-auto">
                            <button
                              className="btn btn-outline-primary"
                              onClick={() => handleRecentSearchClick('payment')}
                            >
                              Payment APIs
                            </button>
                          </div>
                          <div className="col-auto">
                            <button
                              className="btn btn-outline-primary"
                              onClick={() => handleRecentSearchClick('maps')}
                            >
                              Maps APIs
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchPage;