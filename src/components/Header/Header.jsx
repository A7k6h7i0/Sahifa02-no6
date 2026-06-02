import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 150) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  return (
    <header className="site-header">
      {/* Top Bar */}
      <div className="top-bar">
        <div className="container top-bar-inner">
          <div className="top-date">{currentDate}</div>
          <div className="top-socials">
            <a href="#">FB</a>
            <a href="#">TW</a>
            <a href="#">IG</a>
          </div>
        </div>
      </div>

      {/* Main Logo Area */}
      <div className="container header-main">
        <div className="logo-area">
          <Link to="/">
            <h1 className="logo-text">Sahifa<span>News</span></h1>
          </Link>
          <p className="tagline">Modern News & Magazine</p>
        </div>
        <div className="ad-area">
          <div className="ad-placeholder glass-panel">
            <span>728 x 90 Ad Space</span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className={`nav-wrapper ${isSticky ? 'sticky glass-panel' : ''}`}>
        <div className="container">
          <nav className="main-nav">
            <ul className="nav-menu">
              <li><NavLink to="/">Home</NavLink></li>
              <li><NavLink to="/world">World</NavLink></li>
              <li><NavLink to="/environment">Environment</NavLink></li>
              <li><NavLink to="/technology">Technology</NavLink></li>
              <li><NavLink to="/health">Health</NavLink></li>
              <li><NavLink to="/sports">Sports</NavLink></li>
            </ul>
            <div className="nav-search">
              <input type="text" placeholder="Search..." className="glass-panel" />
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
