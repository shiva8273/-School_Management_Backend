import React from 'react';
import { useNavigate } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="homepage">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Journey Begins Here</h1>
          <p className="hero-subtitle">Discover comfort, reliability, and affordable bus travel across the country</p>
          <button className="cta-button" onClick={() => navigate('/buses')}>
            Explore Buses
            <span className="arrow">→</span>
          </button>
        </div>
        <div className="floating-elements">
          <div className="float-circle circle-1"></div>
          <div className="float-circle circle-2"></div>
          <div className="float-circle circle-3"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2 className="section-title">Why Choose Us</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🎫</div>
            <h3>Easy Booking</h3>
            <p>Book your seats in seconds with our streamlined process</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💺</div>
            <h3>Comfortable Seats</h3>
            <p>Luxury seating with ample legroom for a relaxing journey</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3>Best Prices</h3>
            <p>Competitive rates without compromising on quality</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🛡️</div>
            <h3>Safe & Secure</h3>
            <p>Your safety is our priority with experienced drivers</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="stat-item">
          <h3 className="stat-number">500+</h3>
          <p className="stat-label">Daily Routes</p>
        </div>
        <div className="stat-item">
          <h3 className="stat-number">50K+</h3>
          <p className="stat-label">Happy Travelers</p>
        </div>
        <div className="stat-item">
          <h3 className="stat-number">100+</h3>
          <p className="stat-label">Destinations</p>
        </div>
        <div className="stat-item">
          <h3 className="stat-number">24/7</h3>
          <p className="stat-label">Customer Support</p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2>Ready to Start Your Journey?</h2>
        <p>Book your tickets now and travel with confidence</p>
        <button className="cta-button-secondary" onClick={() => navigate('/buses')}>
          View Available Buses
        </button>
      </section>
    </div>
  );
};

export default HomePage;