import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home/Home';
import Environment from './pages/Environment/Environment';
import Technology from './pages/Technology/Technology';
import Category from './pages/Category/Category';
import NotFound from './pages/NotFound/NotFound';

function App() {
  return (
    <Router>
      <div className="app-wrapper">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/environment" element={<Environment />} />
          <Route path="/technology" element={<Technology />} />
          <Route path="/world" element={<Category title="World" />} />
          <Route path="/health" element={<Category title="Health" />} />
          <Route path="/sports" element={<Category title="Sports" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
