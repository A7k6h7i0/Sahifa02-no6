import React from 'react';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="page-wrapper" style={{display: 'flex', flexDirection: 'column', minHeight: '100vh'}}>
      <Header />
      
      <main className="main-content container" style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '100px 0'}}>
        <div className="glass-card" style={{padding: '50px', textAlign: 'center', maxWidth: '600px'}}>
          <h1 style={{fontSize: '4rem', color: 'var(--color-primary)', marginBottom: '20px'}}>404</h1>
          <h2 style={{marginBottom: '20px'}}>Page Not Found</h2>
          <p className="text-muted" style={{marginBottom: '30px'}}>
            Oops! The page you are looking for doesn't exist or hasn't been built yet.
          </p>
          <Link to="/" className="btn btn-primary">Return to Homepage</Link>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default NotFound;
