import React from 'react';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      {/* Social Counter Widget */}
      <div className="widget glass-card">
        <h3 className="widget-title">Stay Connected</h3>
        <div className="social-counter">
          <div className="social-box fb">
            <span className="count">12.5K</span>
            <span className="label">Fans</span>
          </div>
          <div className="social-box tw">
            <span className="count">8.2K</span>
            <span className="label">Followers</span>
          </div>
          <div className="social-box yt">
            <span className="count">15K</span>
            <span className="label">Subs</span>
          </div>
        </div>
      </div>

      {/* Popular Posts Widget */}
      <div className="widget glass-card">
        <h3 className="widget-title">Popular Articles</h3>
        <ul className="popular-posts">
          <li>
            <div className="post-thumb" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=150&q=80)' }}></div>
            <div className="post-info">
              <h4><a href="#">10 Ways to Reduce Plastic Waste in Your Home</a></h4>
              <span className="meta text-muted">May 28, 2026</span>
            </div>
          </li>
          <li>
            <div className="post-thumb" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=150&q=80)' }}></div>
            <div className="post-info">
              <h4><a href="#">The Rise of Urban Farming</a></h4>
              <span className="meta text-muted">May 25, 2026</span>
            </div>
          </li>
          <li>
            <div className="post-thumb" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=150&q=80)' }}></div>
            <div className="post-info">
              <h4><a href="#">Understanding Carbon Credits</a></h4>
              <span className="meta text-muted">May 20, 2026</span>
            </div>
          </li>
        </ul>
      </div>

      {/* Categories Widget */}
      <div className="widget glass-card">
        <h3 className="widget-title">Topics</h3>
        <ul className="category-list">
          <li><a href="#">Climate Change <span>(42)</span></a></li>
          <li><a href="#">Renewable Energy <span>(35)</span></a></li>
          <li><a href="#">Wildlife <span>(18)</span></a></li>
          <li><a href="#">Sustainable Living <span>(56)</span></a></li>
          <li><a href="#">Eco-Tech <span>(29)</span></a></li>
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
