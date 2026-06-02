import React from 'react';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <div className="container hero-section">
      <div className="hero-grid">
        {/* Main large story */}
        <div className="hero-main glass-card">
          <div className="hero-image" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1000&q=80)' }}></div>
          <div className="hero-content glass-panel">
            <span className="category-tag">Environment</span>
            <h2><a href="#">The Future of Renewable Energy: Innovations Shaping 2026</a></h2>
            <div className="hero-meta text-muted">
              <span>By Alex Green</span> &bull; <span>June 2, 2026</span>
            </div>
          </div>
        </div>

        {/* Side stories */}
        <div className="hero-side">
          <div className="hero-sub glass-card">
            <div className="hero-image" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=600&q=80)' }}></div>
            <div className="hero-content glass-panel">
              <span className="category-tag">Wildlife</span>
              <h3><a href="#">Conservation Efforts Lead to Rise in Endangered Species</a></h3>
              <div className="hero-meta text-muted">
                <span>June 1, 2026</span>
              </div>
            </div>
          </div>
          <div className="hero-sub glass-card">
            <div className="hero-image" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=600&q=80)' }}></div>
            <div className="hero-content glass-panel">
              <span className="category-tag">Technology</span>
              <h3><a href="#">New AI Models Help Predict Climate Change Patterns</a></h3>
              <div className="hero-meta text-muted">
                <span>May 30, 2026</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
