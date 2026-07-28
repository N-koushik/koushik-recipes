import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import LoadingSpinner from '../components/LoadingSpinner';
import { ArrowLeft, Clock, Heart, CheckCircle2, ListOrdered, Frown } from 'lucide-react';

const RecipeDetails = ({ favorites = [], onToggleFavorite }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [checkedIngredients, setCheckedIngredients] = useState({});

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        setLoading(true);
        setError(null);
      const res = await axios.get(
  `${import.meta.env.VITE_API_URL}/api/recipes/${id}`
);
        setRecipe(res.data);
      } catch (err) {
        console.error('Error fetching recipe details:', err);
        if (err.response && err.response.status === 404) {
          setError('Recipe not found');
        } else {
          setError('Failed to load recipe details.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id]);

  const isFavorite = recipe && favorites.some((fav) => fav._id === recipe._id);

  const toggleIngredientCheck = (index) => {
    setCheckedIngredients((prev) => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  if (loading) return <LoadingSpinner message="Preparing recipe details..." />;

  if (error || !recipe) {
    return (
      <div className="empty-state">
        <Frown className="empty-icon" style={{ color: '#EF4444' }} />
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.5rem' }}>
          {error || 'Recipe Not Found'}
        </h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
          The requested recipe does not exist or may have been deleted.
        </p>
        <button className="btn-primary" onClick={() => navigate('/')}>
          <ArrowLeft size={18} />
          Back to Recipes
        </button>
      </div>
    );
  }

  const fallbackImage = "https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&w=800&q=80";

  return (
    <div className="details-container">
      {/* Hero Showcase Header */}
      <div className="details-hero">
        <img
          src={recipe.image || fallbackImage}
          alt={recipe.name}
          className="details-hero-image"
          onError={(e) => {
            e.target.src = fallbackImage;
          }}
        />
        <div className="details-hero-overlay">
          <div className="back-btn-row">
            <button className="btn-glass" onClick={() => navigate(-1)}>
              <ArrowLeft size={18} />
              <span>Back</span>
            </button>

            <button
              className={`btn-glass ${isFavorite ? 'is-favorite' : ''}`}
              onClick={() => onToggleFavorite(recipe)}
              style={{ color: isFavorite ? '#EF4444' : 'inherit' }}
            >
              <Heart size={18} fill={isFavorite ? '#EF4444' : 'none'} />
              <span>{isFavorite ? 'Saved in Favorites' : 'Save Recipe'}</span>
            </button>
          </div>

          <div className="details-title-group">
            <div className="details-badge-row">
              <span className="category-tag" style={{ position: 'static' }}>
                {recipe.category}
              </span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  background: 'rgba(255, 255, 255, 0.2)',
                  backdropFilter: 'blur(6px)',
                  padding: '0.3rem 0.75rem',
                  borderRadius: '9999px',
                  fontSize: '0.85rem',
                  fontWeight: 600
                }}
              >
                <Clock size={15} />
                {recipe.cookTime}
              </span>
            </div>
            <h1 className="details-title">{recipe.name}</h1>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="details-content-grid">
        {/* Ingredients Column */}
        <aside className="section-box">
          <h2 className="section-title">
            <CheckCircle2 size={22} color="#FF6B35" />
            <span>Ingredients</span>
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
            Check off ingredients as you prepare:
          </p>

          <ul className="ingredients-list">
            {recipe.ingredients && recipe.ingredients.map((ing, idx) => (
              <li
                key={idx}
                className="ingredient-item"
                onClick={() => toggleIngredientCheck(idx)}
                style={{
                  cursor: 'pointer',
                  textDecoration: checkedIngredients[idx] ? 'line-through' : 'none',
                  opacity: checkedIngredients[idx] ? 0.6 : 1,
                  background: checkedIngredients[idx] ? '#F1F5F9' : 'white'
                }}
              >
                <input
                  type="checkbox"
                  className="checkbox-custom"
                  checked={!!checkedIngredients[idx]}
                  onChange={() => {}} // Handled by parent li click
                />
                <span>{ing}</span>
              </li>
            ))}
          </ul>
        </aside>

        {/* Preparation Steps Column */}
        <main className="section-box">
          <h2 className="section-title">
            <ListOrdered size={22} color="#FF6B35" />
            <span>Preparation Steps</span>
          </h2>

          <div className="steps-list">
            {recipe.steps && recipe.steps.map((step, idx) => (
              <div key={idx} className="step-card">
                <div className="step-number">{idx + 1}</div>
                <div className="step-text">{step}</div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default RecipeDetails;
