import React from 'react';
import { Link } from 'react-router-dom';
import './TrendingCarousel.css';

const TrendingCarousel = () => {
  const trendingItems = [
    {
      id: 1,
      title: "Ocean Cleanup Project Removes 1M Pounds of Plastic",
      image: "/img/ocean.svg",
      category: "Environment"
    },
    {
      id: 2,
      title: "New AI Tool Optimizes Grid Energy Distribution",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80",
      category: "Technology"
    },
    {
      id: 3,
      title: "Vertical Farming Startups See Massive Growth",
      image: "https://images.unsplash.com/photo-1530836369250-ef71a3bf5e15?auto=format&fit=crop&w=400&q=80",
      category: "Agriculture"
    },
    {
      id: 4,
      title: "Biodegradable Packaging Mandate Passed in EU",
      image: "https://images.unsplash.com/photo-1605600659873-d808a1d14b48?auto=format&fit=crop&w=400&q=80",
      category: "World"
    }
  ];

  return (
    <div className="trending-section">
      <div className="section-heading container">
        <h2 className="section-title">Trending Now</h2>
      </div>
      <div className="carousel-container">
        <div className="carousel-track">
          {/* Double the items for seamless infinite scroll if we wanted to animate, 
              but for now just a flex row with overflow */}
          {trendingItems.map((item) => (
            <div key={item.id} className="carousel-item glass-card">
              <div className="carousel-image" style={{ backgroundImage: `url(${item.image})` }}></div>
              <div className="carousel-content">
                <span className="category-tag">{item.category}</span>
                <h4><Link to={`/article/${item.id}`}>{item.title}</Link></h4>
              </div>
            </div>
          ))}
          {/* Duplicating for visual fullness on large screens */}
          {trendingItems.map((item) => (
            <div key={`dup-${item.id}`} className="carousel-item glass-card">
              <div className="carousel-image" style={{ backgroundImage: `url(${item.image})` }}></div>
              <div className="carousel-content">
                <span className="category-tag">{item.category}</span>
                <h4><Link to={`/article/${item.id}`}>{item.title}</Link></h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrendingCarousel;
