import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container footer-widgets">
        <div className="footer-col">
          <h3>About Sahifa</h3>
          <p className="text-muted">
            We are dedicated to bringing you the latest news and insights. Join us in building a better future.
          </p>
        </div>
        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#">Editorial Policy</a></li>
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">Advertise with us</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h3>Newsletter</h3>
          <p className="text-muted">Subscribe to get the latest news straight to your inbox.</p>
          <form className="newsletter-form">
            <input type="email" placeholder="Your email address" className="glass-panel" />
            <button type="submit" className="btn btn-primary">Subscribe</button>
          </form>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Sahifa Theme. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
