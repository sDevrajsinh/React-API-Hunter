import React, { useEffect, useState } from 'react';
import { Search, Code, Sparkles, TrendingUp, Clock } from 'lucide-react';

// Mock API service for demonstration
const getRandomApis = async () => {
  return [
    {
      id: 1,
      API: 'OpenWeather API',
      Description: 'Weather data for any location worldwide',
      Link: 'https://openweathermap.org/api',
      Category: 'Weather'
    },
    {
      id: 2,
      API: 'JSONPlaceholder',
      Description: 'Fake REST API for testing and prototyping',
      Link: 'https://jsonplaceholder.typicode.com',
      Category: 'Testing'
    },
    {
      id: 3,
      API: 'Dog API',
      Description: 'Random dog images and breed information',
      Link: 'https://dog.ceo/dog-api/',
      Category: 'Animals'
    }
  ];
};

// Mock ApiCard component
const ApiCard = ({ api }) => (
  <div className="api-card h-100 fade-in-up">
    <div className="card-body">
      <h5 className="card-title">{api.API}</h5>
      <p className="card-text">{api.Description}</p>
      <div className="api-meta d-flex justify-content-between align-items-center">
        <span className="badge">{api.Category}</span>
        <button className="btn btn-sm btn-primary">
          Test API
        </button>
      </div>
    </div>
  </div>
);

const HomePage = () => {
  const recentlyBrowsedApis = []; // Mock empty state
  const [featuredApis, setFeaturedApis] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedApis = async () => {
      try {
        setIsLoading(true);
        const randomApis = await getRandomApis();
        setFeaturedApis(randomApis);
      } catch (error) {
        console.error('Error fetching featured APIs:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchFeaturedApis();
  }, []);

  return (
    <div className="app-container">
      {/* Enhanced Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8">
              <h1 className="display-4 fw-bold mb-4 fade-in-up">
                Discover and Test APIs with Ease
              </h1>
              <p className="lead mb-5 fade-in-up stagger-1">
                API Hunter helps you find, test, and save public APIs for your projects.
                Streamline your development workflow with our powerful API discovery platform.
              </p>
              <div className="d-flex flex-column flex-sm-row justify-content-center gap-3 fade-in-up stagger-2">
                <button className="btn btn-light btn-lg d-flex align-items-center justify-content-center">
                  <Search size={20} className="me-2" />
                  <span>Search APIs</span>
                </button>
                <button className="btn btn-outline-light btn-lg d-flex align-items-center justify-content-center">
                  <Code size={20} className="me-2" />
                  <span>Test an API</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container my-5 py-5">
        <div className="row g-4 mb-5">
          <div className="col-md-4 fade-in-up">
            <div className="text-center">
              <div className="mb-3">
                <Search size={48} className="text-primary" />
              </div>
              <h4>Discover APIs</h4>
              <p className="text-muted">
                Search through thousands of public APIs across different categories and find the perfect fit for your project.
              </p>
            </div>
          </div>
          <div className="col-md-4 fade-in-up stagger-1">
            <div className="text-center">
              <div className="mb-3">
                <Code size={48} className="text-primary" />
              </div>
              <h4>Test Instantly</h4>
              <p className="text-muted">
                Test API endpoints directly in your browser without writing any code. See responses in real-time.
              </p>
            </div>
          </div>
          <div className="col-md-4 fade-in-up stagger-2">
            <div className="text-center">
              <div className="mb-3">
                <Sparkles size={48} className="text-primary" />
              </div>
              <h4>Save & Organize</h4>
              <p className="text-muted">
                Save your favorite APIs and organize them for easy access. Build your personal API library.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured APIs Section */}
      <section className="container mb-5">
        <div className="d-flex align-items-center mb-4">
          <TrendingUp size={24} className="text-primary me-2" />
          <h2 className="mb-0">Featured APIs</h2>
        </div>

        {isLoading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="text-muted mt-3">Loading featured APIs...</p>
          </div>
        ) : featuredApis.length > 0 ? (
          <div className="row g-4">
            {featuredApis.map((api, index) => (
              <div className="col-md-6 col-lg-4" key={api.id}>
                <div className={`fade-in-up stagger-${index + 1}`}>
                  <ApiCard api={api} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-5">
            <p className="text-muted">No featured APIs available at the moment.</p>
          </div>
        )}
      </section>

      {/* Recently Viewed APIs Section */}
      {recentlyBrowsedApis.length > 0 && (
        <section className="container mb-5">
          <div className="d-flex align-items-center mb-4">
            <Clock size={24} className="text-primary me-2" />
            <h2 className="mb-0">Recently Viewed APIs</h2>
          </div>
          <div className="row g-4">
            {recentlyBrowsedApis.map((api, index) => (
              <div className="col-md-6 col-lg-4" key={index}>
                <div className={`fade-in-up stagger-${index + 1}`}>
                  <ApiCard api={api} />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Call to Action Section */}
      <section className="container text-center py-5 mb-5">
        <div className="row justify-content-center">
          <div className="col-lg-6">
            <h3 className="mb-3">Ready to Start Building?</h3>
            <p className="text-muted mb-4">
              Join thousands of developers who use API Hunter to accelerate their development process.
            </p>
            <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
              <button className="btn btn-primary btn-lg">
                Get Started Now
              </button>
              <button className="btn btn-outline-primary btn-lg">
                View Saved APIs
              </button>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        /* Enhanced API Hunter Styles */
        :root {
            --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            --secondary-gradient: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
            --success-gradient: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
            --danger-gradient: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
            --dark-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

            --card-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
            --card-hover-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
            --border-radius: 12px;
            --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

            --text-primary: #2d3748;
            --text-secondary: #718096;
            --bg-light: #f8fafc;
            --bg-card: #ffffff;
        }

        .app-container {
            min-height: 100vh;
            background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
        }

        /* Hero Section */
        .hero-section {
            background: var(--primary-gradient);
            color: white;
            padding: 5rem 0;
            position: relative;
            overflow: hidden;
        }

        .hero-section::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 100" fill="rgba(255,255,255,0.1)"><polygon points="0,100 1000,0 1000,100"/></svg>');
            background-size: cover;
        }

        .hero-section .container {
            position: relative;
            z-index: 1;
        }

        .hero-section h1 {
            font-weight: 800;
            margin-bottom: 1.5rem;
            text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }

        .hero-section .lead {
            font-size: 1.25rem;
            opacity: 0.95;
            max-width: 600px;
            margin: 0 auto 2rem;
        }

        /* Enhanced Buttons */
        .btn {
            font-weight: 500;
            border-radius: var(--border-radius);
            padding: 0.75rem 1.5rem;
            transition: var(--transition);
            border: none;
            position: relative;
            overflow: hidden;
        }

        .btn::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
            transition: var(--transition);
        }

        .btn:hover::before {
            left: 100%;
        }

        .btn-primary {
            background: var(--primary-gradient);
            box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
        }

        .btn-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 25px rgba(102, 126, 234, 0.6);
        }

        .btn-outline-primary {
            border: 2px solid #667eea;
            color: #667eea;
            background: transparent;
        }

        .btn-outline-primary:hover {
            background: var(--primary-gradient);
            transform: translateY(-2px);
            box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
        }

        /* Enhanced Cards */
        .api-card {
            border: none;
            border-radius: var(--border-radius);
            box-shadow: var(--card-shadow);
            transition: var(--transition);
            background: var(--bg-card);
            overflow: hidden;
            cursor: pointer;
            position: relative;
            padding: 1.5rem;
        }

        .api-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 4px;
            background: var(--primary-gradient);
            transform: scaleX(0);
            transform-origin: left;
            transition: var(--transition);
        }

        .api-card:hover {
            transform: translateY(-8px);
            box-shadow: var(--card-hover-shadow);
        }

        .api-card:hover::before {
            transform: scaleX(1);
        }

        .card-title {
            font-weight: 600;
            color: var(--text-primary);
            margin-bottom: 0.5rem;
        }

        .card-text {
            color: var(--text-secondary);
            font-size: 0.9rem;
            line-height: 1.5;
        }

        .api-meta .badge {
            background: rgba(102, 126, 234, 0.1) !important;
            color: #667eea !important;
            border: 1px solid rgba(102, 126, 234, 0.2);
            font-weight: 500;
            padding: 0.4rem 0.8rem;
            border-radius: 20px;
        }

        .text-primary {
            color: #667eea !important;
        }

        .text-muted {
            color: var(--text-secondary) !important;
        }

        /* Animation Classes */
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .fade-in-up {
            animation: fadeInUp 0.6s ease-out;
        }

        .stagger-1 {
            animation-delay: 0.1s;
        }

        .stagger-2 {
            animation-delay: 0.2s;
        }

        .stagger-3 {
            animation-delay: 0.3s;
        }

        .stagger-4 {
            animation-delay: 0.4s;
        }

        /* Responsive Design */
        @media (max-width: 768px) {
            .hero-section {
                padding: 3rem 0;
            }

            .hero-section h1 {
                font-size: 2rem;
            }

            .api-card {
                margin-bottom: 1rem;
            }
        }
      `}</style>
    </div>
  );
};

export default HomePage;