import React from 'react';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import ArticleCard from '../../components/ArticleCard/ArticleCard';
import './Technology.css';

const Technology = () => {
  const techArticles = [
    {
      id: 21,
      title: "New AI Tool Optimizes Grid Energy Distribution",
      category: "Technology",
      date: "June 2, 2026",
      excerpt: "Machine learning algorithms are predicting energy spikes to perfectly distribute solar and wind power.",
      imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 22,
      title: "Breakthrough Battery Technology Reduces Dependence on Rare Earths",
      category: "Technology",
      date: "May 29, 2026",
      excerpt: "Researchers have developed a sodium-ion battery that could replace lithium in large-scale energy storage.",
      imageUrl: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 23,
      title: "Smart Cities: Integrating Nature into Concrete Jungles",
      category: "Technology",
      date: "May 25, 2026",
      excerpt: "How IoT sensors are being used to manage urban forests and vertical gardens efficiently.",
      imageUrl: "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 24,
      title: "The Next Generation of Solar Panels is Here",
      category: "Hardware",
      date: "May 20, 2026",
      excerpt: "Perovskite solar cells promise to double the efficiency of current silicon-based panels.",
      imageUrl: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 25,
      title: "Blockchain for Carbon Tracking: A Complete Guide",
      category: "Software",
      date: "May 15, 2026",
      excerpt: "How distributed ledger technology is providing transparency to the carbon credit market.",
      imageUrl: "https://images.unsplash.com/photo-1639322537504-6427a16b0a28?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 26,
      title: "Electric Aviation: The First Commercial Zero-Emission Flight",
      category: "Transport",
      date: "May 10, 2026",
      excerpt: "A historic day as a fully electric commercial aircraft completes a 500-mile journey.",
      imageUrl: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=600&q=80"
    }
  ];

  return (
    <div className="page-wrapper">
      <Header />
      
      <div className="category-header tech-header glass-card">
        <div className="container">
          <h1>Tech Innovations</h1>
          <p>Exploring the technology that is shaping our future.</p>
        </div>
      </div>
      
      <main className="main-content container">
        <div className="tech-grid">
          {techArticles.map(article => (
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
          <a href="#" className="btn btn-primary">Load More Innovations</a>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Technology;
