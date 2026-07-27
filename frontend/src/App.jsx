import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import RecipeDetails from './pages/RecipeDetails';
import Admin from './pages/Admin';
import AddRecipe from './pages/AddRecipe';
import EditRecipe from './pages/EditRecipe';
import Favorites from './pages/Favorites';

const App = () => {
  // LocalStorage state for Favorites
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('gourmet_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('gourmet_favorites', JSON.stringify(favorites));
    } catch (e) {
      console.error('Failed to save favorites to localStorage:', e);
    }
  }, [favorites]);

  const handleToggleFavorite = (recipe) => {
    setFavorites((prev) => {
      const exists = prev.some((item) => item._id === recipe._id);
      if (exists) {
        return prev.filter((item) => item._id !== recipe._id);
      } else {
        return [...prev, recipe];
      }
    });
  };

  return (
    <div className="app-container">
      <Navbar favoriteCount={favorites.length} />

      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />
          <Route
            path="/recipe/:id"
            element={
              <RecipeDetails
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />
          <Route path="/admin" element={<Admin />} />
          <Route path="/add-recipe" element={<AddRecipe />} />
          <Route path="/edit-recipe/:id" element={<EditRecipe />} />
          <Route
            path="/favorites"
            element={
              <Favorites
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />
          <Route
            path="*"
            element={
              <div className="empty-state">
                <h2>404 - Page Not Found</h2>
                <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                  The requested page does not exist.
                </p>
              </div>
            }
          />
        </Routes>
      </main>

      <footer style={{
        textAlign: 'center',
        padding: '2rem 1rem',
        borderTop: '1px solid var(--border-color)',
        color: 'var(--text-muted)',
        fontSize: '0.9rem',
        marginTop: '3rem',
        background: 'white'
      }}>
        <p>© {new Date().getFullYear()} GourmetCraft MERN Application. Built with React, Node, Express & MongoDB.</p>
      </footer>
    </div>
  );
};

export default App;
