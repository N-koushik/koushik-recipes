import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Heart, ArrowRight } from 'lucide-react';

const RecipeCard = ({ recipe, isFavorite, onToggleFavorite }) => {
  const { _id, name, image, category, cookTime } = recipe;

  const fallbackImage = "https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&w=800&q=80";

  return (
    <div className="recipe-card" id={`recipe-card-${_id}`}>
      <div className="card-image-wrapper">
        <img
          src={image || fallbackImage}
          alt={name}
          className="card-image"
          onError={(e) => {
            e.target.src = fallbackImage;
          }}
        />
        <span className="category-tag">{category}</span>
        
        <button
          type="button"
          className={`favorite-btn-overlay ${isFavorite ? 'is-favorite' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(recipe);
          }}
          title={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
        >
          <Heart size={18} fill={isFavorite ? '#EF4444' : 'none'} />
        </button>
      </div>

      <div className="card-body">
        <h3 className="recipe-name">{name}</h3>
        
        <div className="recipe-meta-row">
          <div className="meta-item">
            <Clock size={16} color="#FF6B35" />
            <span>{cookTime}</span>
          </div>
        </div>

        <div className="card-footer">
          <Link to={`/recipe/${_id}`} className="view-details-btn">
            <span>View Details</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
