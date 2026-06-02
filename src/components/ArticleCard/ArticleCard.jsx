import React from 'react';
import './ArticleCard.css';

const ArticleCard = ({ title, category, date, excerpt, imageUrl }) => {
  return (
    <article className="article-card glass-card">
      <div className="article-thumb">
        <a href="#">
          <img src={imageUrl} alt={title} />
        </a>
        <span className="category-tag absolute-tag">{category}</span>
      </div>
      <div className="article-content">
        <h3 className="article-title">
          <a href="#">{title}</a>
        </h3>
        <div className="article-meta text-muted">
          <span>{date}</span>
        </div>
        <p className="article-excerpt">{excerpt}</p>
        <a href="#" className="btn btn-primary read-more">Read More</a>
      </div>
    </article>
  );
};

export default ArticleCard;
