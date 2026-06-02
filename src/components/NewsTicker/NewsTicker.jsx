import React from 'react';
import './NewsTicker.css';

const NewsTicker = () => {
  const newsItems = [
    "New eco-friendly policies introduced globally to reduce carbon footprint by 2030.",
    "Breakthrough in solar panel efficiency reported by leading research institute.",
    "Local community plants 10,000 trees in urban reforestation effort.",
    "Electric vehicle sales surpass traditional cars in major European markets."
  ];

  return (
    <div className="container">
      <div className="news-ticker glass-card">
        <div className="ticker-label">
          Breaking News
        </div>
        <div className="ticker-content">
          <div className="ticker-scroll">
            {newsItems.map((item, index) => (
              <span key={index} className="ticker-item">
                <a href="#">{item}</a>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsTicker;
