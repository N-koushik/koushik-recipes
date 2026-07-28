import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Plus, Trash2, ArrowLeft, Image as ImageIcon } from 'lucide-react';

const CATEGORIES = [
  'Italian',
  'Indian',
  'Mexican',
  'Japanese',
  'Breakfast',
  'Healthy',
  'Dessert',
  'American',
  'Chinese'
];

const AddRecipe = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    image: '',
    category: 'Italian',
    cookTime: ''
  });

  const [ingredients, setIngredients] = useState(['']);
  const [steps, setSteps] = useState(['']);
  const [validationError, setValidationError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Field change handler
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setValidationError('');
  };

  // Ingredients Handlers
  const handleIngredientChange = (index, value) => {
    const newIngredients = [...ingredients];
    newIngredients[index] = value;
    setIngredients(newIngredients);
    setValidationError('');
  };

  const addIngredientField = () => {
    setIngredients([...ingredients, '']);
  };

  const removeIngredientField = (index) => {
    if (ingredients.length === 1) return;
    setIngredients(ingredients.filter((_, i) => i !== index));
  };

  // Steps Handlers
  const handleStepChange = (index, value) => {
    const newSteps = [...steps];
    newSteps[index] = value;
    setSteps(newSteps);
    setValidationError('');
  };

  const addStepField = () => {
    setSteps([...steps, '']);
  };

  const removeStepField = (index) => {
    if (steps.length === 1) return;
    setSteps(steps.filter((_, i) => i !== index));
  };

  // Submit Handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Client-side Validation
    if (!formData.name.trim()) {
      setValidationError('Recipe Name is required');
      return;
    }
    if (!formData.image.trim()) {
      setValidationError('Image URL is required');
      return;
    }
    if (!formData.category.trim()) {
      setValidationError('Category is required');
      return;
    }
    if (!formData.cookTime.trim()) {
      setValidationError('Cook Time is required');
      return;
    }

    const cleanIngredients = ingredients.filter((ing) => ing.trim() !== '');
    if (cleanIngredients.length === 0) {
      setValidationError('At least one non-empty Ingredient is required');
      return;
    }

    const cleanSteps = steps.filter((step) => step.trim() !== '');
    if (cleanSteps.length === 0) {
      setValidationError('At least one non-empty Preparation Step is required');
      return;
    }

    try {
      setIsSubmitting(true);
      setValidationError('');

      const newRecipe = {
        name: formData.name.trim(),
        image: formData.image.trim(),
        category: formData.category.trim(),
        cookTime: formData.cookTime.trim(),
        ingredients: cleanIngredients,
        steps: cleanSteps
      };

      await axios.post(`${import.meta.env.VITE_API_URL}/api/recipes`, newRecipe);
      navigate('/');
    } catch (err) {
      console.error('Error adding recipe:', err);
      if (err.response && err.response.data && err.response.data.message) {
        setValidationError(err.response.data.message);
      } else {
        setValidationError('Failed to create recipe. Please check backend connection.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <button className="btn-secondary" onClick={() => navigate(-1)} style={{ marginBottom: '1.5rem' }}>
        <ArrowLeft size={18} />
        <span>Back</span>
      </button>

      <div className="form-card">
        <h1 className="form-title">Create New Recipe</h1>
        <p className="form-subtitle">Share your favorite culinary creation with the world.</p>

        {validationError && (
          <div className="alert-toast alert-error">
            <span>{validationError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Recipe Name */}
          <div className="form-group">
            <label className="form-label" htmlFor="recipe-name">Recipe Name *</label>
            <input
              id="recipe-name"
              type="text"
              name="name"
              className="styled-input"
              style={{ paddingLeft: '1rem' }}
              placeholder="e.g. Creamy Tuscan Garlic Chicken"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          {/* Row 2: Category & Cook Time */}
          <div className="form-row-2">
            <div className="form-group">
              <label className="form-label" htmlFor="recipe-category">Category *</label>
              <select
                id="recipe-category"
                name="category"
                className="styled-select"
                style={{ paddingLeft: '1rem' }}
                value={formData.category}
                onChange={handleChange}
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="recipe-cooktime">Cook Time *</label>
              <input
                id="recipe-cooktime"
                type="text"
                name="cookTime"
                className="styled-input"
                style={{ paddingLeft: '1rem' }}
                placeholder="e.g. 30 mins"
                value={formData.cookTime}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Image URL */}
          <div className="form-group">
            <label className="form-label" htmlFor="recipe-image">Image URL *</label>
            <input
              id="recipe-image"
              type="url"
              name="image"
              className="styled-input"
              style={{ paddingLeft: '1rem' }}
              placeholder="https://images.unsplash.com/photo-..."
              value={formData.image}
              onChange={handleChange}
            />

            {/* Live Image Preview */}
            {formData.image.trim() && (
              <div className="image-preview-box">
                <img
                  src={formData.image}
                  alt="Recipe Preview"
                  className="image-preview-img"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>
            )}
          </div>

          {/* Ingredients List */}
          <div className="form-group">
            <label className="form-label">Ingredients List *</label>
            {ingredients.map((ingredient, idx) => (
              <div key={idx} className="dynamic-input-row">
                <input
                  type="text"
                  className="styled-input"
                  style={{ paddingLeft: '1rem' }}
                  placeholder={`Ingredient #${idx + 1}`}
                  value={ingredient}
                  onChange={(e) => handleIngredientChange(idx, e.target.value)}
                />
                <button
                  type="button"
                  className="btn-danger"
                  onClick={() => removeIngredientField(idx)}
                  disabled={ingredients.length === 1}
                  title="Remove Ingredient"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
            <button
              type="button"
              className="btn-secondary"
              onClick={addIngredientField}
              style={{ marginTop: '0.5rem', width: '100%', justifyContent: 'center' }}
            >
              <Plus size={16} />
              <span>Add Another Ingredient</span>
            </button>
          </div>

          {/* Preparation Steps */}
          <div className="form-group">
            <label className="form-label">Preparation Steps *</label>
            {steps.map((step, idx) => (
              <div key={idx} className="dynamic-input-row">
                <textarea
                  className="styled-input"
                  style={{ paddingLeft: '1rem', minHeight: '60px', resize: 'vertical' }}
                  placeholder={`Step #${idx + 1}`}
                  value={step}
                  onChange={(e) => handleStepChange(idx, e.target.value)}
                />
                <button
                  type="button"
                  className="btn-danger"
                  onClick={() => removeStepField(idx)}
                  disabled={steps.length === 1}
                  title="Remove Step"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
            <button
              type="button"
              className="btn-secondary"
              onClick={addStepField}
              style={{ marginTop: '0.5rem', width: '100%', justifyContent: 'center' }}
            >
              <Plus size={16} />
              <span>Add Another Step</span>
            </button>
          </div>

          {/* Submit Button */}
          <div style={{ marginTop: '2rem' }}>
            <button
              type="submit"
              className="btn-primary"
              style={{ width: '100%', height: '48px', fontSize: '1rem' }}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Saving Recipe...' : 'Publish Recipe'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddRecipe;
