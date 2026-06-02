import React from 'react';
import Header from '../../components/Header/Header';
import NewsTicker from '../../components/NewsTicker/NewsTicker';
import HeroSection from '../../components/HeroSection/HeroSection';
import TrendingCarousel from '../../components/TrendingCarousel/TrendingCarousel';
import EditorsPicks from '../../components/EditorsPicks/EditorsPicks';
import ArticleCard from '../../components/ArticleCard/ArticleCard';
import Sidebar from '../../components/Sidebar/Sidebar';
import Footer from '../../components/Footer/Footer';
import './Home.css';

const Home = () => {
  const articles = [
    {
      id: 1,
      title: "Sustainable Architecture: Building for the Future",
      category: "Architecture",
      date: "May 29, 2026",
      excerpt: "How modern architects are incorporating green materials and energy-efficient designs to create zero-emission structures.",
      imageUrl: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 2,
      title: "The Impact of Fast Fashion on Global Water Supply",
      category: "Environment",
      date: "May 28, 2026",
      excerpt: "A deep dive into the textile industry's water consumption and the new brands pioneering waterless dyeing techniques.",
      imageUrl: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 3,
      title: "Top 5 Eco-Friendly Destinations for 2026",
      category: "Travel",
      date: "May 27, 2026",
      excerpt: "Plan your next vacation with a clear conscience by visiting these destinations committed to sustainable tourism.",
      imageUrl: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 4,
      title: "Breakthrough Battery Technology Reduces Dependence on Rare Earths",
      category: "Technology",
      date: "May 26, 2026",
      excerpt: "Researchers have developed a sodium-ion battery that could replace lithium in large-scale energy storage.",
      imageUrl: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=600&q=80"
    }
  ];

  return (
    <div className="home-page">
      <Header />
      
      <main className="main-content">
        <NewsTicker />
        <HeroSection />
        <TrendingCarousel />
        
        <div className="container content-layout">
          {/* Main Feed */}
          <div className="main-feed">
            <div className="section-heading">
              <h2 className="section-title">Latest Articles</h2>
            </div>
            
            <div className="articles-grid">
              {articles.map(article => (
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
            
            <div style={{marginTop: 'var(--spacing-xxl)'}}>
              <EditorsPicks />
            </div>
          </div>
          
          {/* Sidebar */}
          <div className="sidebar-container">
            <Sidebar />
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Home;
