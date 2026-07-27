import React from 'react';
import RecipeCard from '../components/RecipeCard';
import { Heart, Utensils } from 'lucide-react';
import { Link } from 'react-router-dom';

const Favorites = ({ favorites = [], onToggleFavorite }) => {
  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#EF4444', fontWeight: 700 }}>
          <Heart size={20} fill="#EF4444" />
          <span>YOUR SAVED RECIPES</span>
        </div>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 700, color: 'var(--dark)' }}>
          Favorite Dishes ({favorites.length})
        </h1>
      </div>

      {favorites.length === 0 ? (
        <div className="empty-state">
          <Utensils className="empty-icon" style={{ color: 'var(--primary)' }} />
          <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.5rem' }}>
            No favorite recipes saved yet
          </h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
            Click the heart icon on any recipe card to save it for quick access anytime!
          </p>
          <Link to="/" className="btn-primary">
            Explore Recipes
          </Link>
        </div>
      ) : (
        <div className="recipe-grid">
          {favorites.map((recipe) => (
            <RecipeCard
              key={recipe._id}
              recipe={recipe}
              isFavorite={true}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;
