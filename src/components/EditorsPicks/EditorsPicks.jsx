import React from 'react';
import { Link } from 'react-router-dom';
import './EditorsPicks.css';

const EditorsPicks = () => {
  const picks = [
    {
      id: 5,
      title: "The Silent Crisis: Soil Degradation in Modern Agriculture",
      image: "/img/soil.svg",
      category: "Environment"
    },
    {
      id: 6,
      title: "Are We Ready for 100% Renewable Grids?",
      image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=600&q=80",
      category: "Energy"
    },
    {
      id: 7,
      title: "Smart Cities: Integrating Nature into Concrete Jungles",
      image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=600&q=80",
      category: "Technology"
    }
  ];

  return (
    <div className="editors-picks-section">
      <div className="section-heading">
        <h2 className="section-title">Editor's Picks</h2>
      </div>
      <div className="picks-grid">
        <div className="pick-main glass-card">
          <div className="pick-image" style={{ backgroundImage: `url(${picks[0].image})` }}></div>
          <div className="pick-content glass-panel">
            <span className="category-tag">{picks[0].category}</span>
            <h3><Link to={`/article/${picks[0].id}`}>{picks[0].title}</Link></h3>
          </div>
        </div>
        <div className="pick-side">
          <div className="pick-sub glass-card">
            <div className="pick-image" style={{ backgroundImage: `url(${picks[1].image})` }}></div>
            <div className="pick-content glass-panel">
              <span className="category-tag">{picks[1].category}</span>
              <h4><Link to={`/article/${picks[1].id}`}>{picks[1].title}</Link></h4>
            </div>
          </div>
          <div className="pick-sub glass-card">
            <div className="pick-image" style={{ backgroundImage: `url(${picks[2].image})` }}></div>
            <div className="pick-content glass-panel">
              <span className="category-tag">{picks[2].category}</span>
              <h4><Link to={`/article/${picks[2].id}`}>{picks[2].title}</Link></h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditorsPicks;
