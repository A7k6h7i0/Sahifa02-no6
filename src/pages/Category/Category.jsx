import React from 'react';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import ArticleCard from '../../components/ArticleCard/ArticleCard';

const Category = ({ title }) => {
  // Generic placeholder articles for any category
  const articles = [
    {
      id: Math.random(),
      title: `Top 10 Insights into ${title} Today`,
      category: title,
      date: "June 2, 2026",
      excerpt: `Discover the latest trends and breaking news happening in the world of ${title}.`,
      imageUrl: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: Math.random(),
      title: `Why ${title} is Changing Faster Than Ever`,
      category: title,
      date: "June 1, 2026",
      excerpt: `An in-depth analysis of the current landscape and future predictions for ${title}.`,
      imageUrl: "/img/world.svg"
    },
    {
      id: Math.random(),
      title: `The Global Impact of ${title}`,
      category: title,
      date: "May 30, 2026",
      excerpt: `Experts weigh in on how developments here will affect communities worldwide.`,
      imageUrl: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: Math.random(),
      title: `Innovations Driving ${title} Forward`,
      category: title,
      date: "May 28, 2026",
      excerpt: `A look at the new methodologies and technologies being adopted.`,
      imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80"
    }
  ];

  return (
    <div className="page-wrapper">
      <Header />
      
      <div className="category-header glass-card" style={{backgroundImage: "linear-gradient(135deg, rgba(46, 125, 50, 0.85), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1500&q=80')"}}>
        <div className="container">
          <h1>{title}</h1>
          <p>The latest news and updates from {title}.</p>
        </div>
      </div>
      
      <main className="main-content container">
        <div className="tech-grid">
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
        
        <div className="pagination" style={{marginTop: 'var(--spacing-xxl)', display: 'flex', justifyContent: 'center'}}>
          <a href="#" className="btn btn-primary">Load More in {title}</a>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Category;
