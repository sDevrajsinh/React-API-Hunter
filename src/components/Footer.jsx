import React from 'react';
import { Link } from 'react-router-dom';
import { Code, Heart, Github, Mail, Globe } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer bg-white border-top">
      <div className="container">
        <div className="row py-4">
          <div className="col-lg-4 col-md-6 mb-4 mb-lg-0">
            <div className="d-flex align-items-center mb-3">
              <Code size={24} className="me-2 text-primary" />
              <h5 className="mb-0 fw-bold">API Hunter</h5>
            </div>
            <p className="text-muted mb-3">
              Discover, test, and manage APIs with ease. Your go-to platform for API exploration and testing.
            </p>
            <div className="d-flex gap-3">
              <a href="#" className="text-muted" title="GitHub">
                <Github size={20} />
              </a>
              <a href="#" className="text-muted" title="Email">
                <Mail size={20} />
              </a>
              <a href="#" className="text-muted" title="Website">
                <Globe size={20} />
              </a>
            </div>
          </div>

          <div className="col-lg-2 col-md-6 mb-4 mb-lg-0">
            <h6 className="fw-bold mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/" className="text-muted text-decoration-none">
                  Home
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/search" className="text-muted text-decoration-none">
                  Search APIs
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/tester" className="text-muted text-decoration-none">
                  API Tester
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/saved" className="text-muted text-decoration-none">
                  Saved APIs
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6 mb-4 mb-lg-0">
            <h6 className="fw-bold mb-3">Features</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <span className="text-muted">API Discovery</span>
              </li>
              <li className="mb-2">
                <span className="text-muted">Real-time Testing</span>
              </li>
              <li className="mb-2">
                <span className="text-muted">Save & Organize</span>
              </li>
              <li className="mb-2">
                <span className="text-muted">Request Builder</span>
              </li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h6 className="fw-bold mb-3">About</h6>
            <p className="text-muted small mb-3">
              API Hunter makes it easy to discover and test public APIs. Built with developers in mind.
            </p>
            <div className="d-flex align-items-center text-muted small">
              <span>Made with</span>
              <Heart size={14} className="mx-1 text-danger" />
              <span>for developers</span>
            </div>
          </div>
        </div>

        <hr className="my-4" />

        <div className="row align-items-center">
          <div className="col-md-6">
            <p className="text-muted small mb-0">
              © {currentYear} API Hunter. All rights reserved.
            </p>
          </div>
          <div className="col-md-6 text-md-end">
            <div className="d-flex justify-content-md-end gap-3">
              <a href="#" className="text-muted small text-decoration-none">
                Privacy Policy
              </a>
              <a href="#" className="text-muted small text-decoration-none">
                Terms of Service
              </a>
              <a href="#" className="text-muted small text-decoration-none">
                Contact
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;