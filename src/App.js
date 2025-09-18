import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import SearchPage from './pages/SearchPage';
import ApiTesterPage from './pages/ApiTesterPage';
import SavedApisPage from './pages/SavedApisPage';
import ErrorBoundary from './components/ErrorBoundary';
import { ToastContainer } from 'react-toastify';

function App() {
  return (
    <ErrorBoundary>
      <div className="app-container d-flex flex-column min-vh-100">
        <Navbar />
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/tester" element={<ApiTesterPage />} />
            <Route path="/saved" element={<SavedApisPage />} />
          </Routes>
        </main>
        <Footer />
        <ToastContainer position="top-right" autoClose={5000} />
      </div>
    </ErrorBoundary>
  );
}

export default App;