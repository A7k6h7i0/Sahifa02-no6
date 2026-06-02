import React from 'react';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import ArticleCard from '../../components/ArticleCard/ArticleCard';
import Sidebar from '../../components/Sidebar/Sidebar';
import './Environment.css';

const Environment = () => {
  const envArticles = [
    {
      id: 11,
      title: "Global Carbon Emissions See First Real Decline",
      category: "Environment",
      date: "June 1, 2026",
      excerpt: "A landmark report shows that global emissions have finally started to decrease thanks to aggressive policy changes.",
      imageUrl: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 12,
      title: "Protecting the Amazon: New Satellite Tech Deployed",
      category: "Conservation",
      date: "May 30, 2026",
      excerpt: "New high-resolution satellites are helping authorities track illegal logging in real-time.",
      imageUrl: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 13,
      title: "The Return of the Coral Reefs",
      category: "Oceans",
      date: "May 28, 2026",
      excerpt: "Marine biologists report a massive resurgence of coral life in previously bleached areas.",
      imageUrl: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 14,
      title: "How to Build a Zero-Waste Kitchen",
      category: "Lifestyle",
      date: "May 25, 2026",
      excerpt: "Practical tips and modern appliances that help you eliminate food waste and plastic completely.",
      imageUrl: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 15,
      title: "The Silent Crisis: Soil Degradation in Modern Agriculture",
      category: "Environment",
      date: "May 20, 2026",
      excerpt: "Why the soil beneath our feet is losing its nutrients and what farmers are doing to fix it.",
      imageUrl: "/img/soil.svg"
    },
    {
      id: 16,
      title: "Ocean Cleanup Project Removes 1M Pounds of Plastic",
      category: "Environment",
      date: "May 15, 2026",
      excerpt: "The ambitious ocean cleanup array has hit a major milestone in the Great Pacific Garbage Patch.",
      imageUrl: "/img/ocean.svg"
    }
  ];

  return (
    <div className="page-wrapper">
      <Header />
      
      <div className="category-header glass-card">
        <div className="container">
          <h1>Environment News</h1>
          <p>The latest updates on climate, conservation, and green living.</p>
        </div>
      </div>
      
      <main className="main-content container content-layout">
        <div className="main-feed">
          <div className="articles-grid">
            {envArticles.map(article => (
              <ArticleCard 
                key={article.id}
                title={article.title}
                category={article.category}
                date={article.date}
                excerpt={article.excerpt}
                imageUrl={article.imageUrl}
              />
            ))}
          </div>
          
          <div className="pagination">
            <a href="#" className="btn btn-primary">Load More Articles</a>
          </div>
        </div>
        
        <div className="sidebar-container">
          <Sidebar />
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Environment;
