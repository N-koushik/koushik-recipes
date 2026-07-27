const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Recipe name is required'],
      trim: true
    },
    image: {
      type: String,
      required: [true, 'Recipe image URL is required'],
      trim: true
    },
    ingredients: {
      type: [String],
      required: [true, 'Ingredients are required'],
      validate: [
        (val) => Array.isArray(val) && val.length > 0,
        'At least one ingredient is required'
      ]
    },
    steps: {
      type: [String],
      required: [true, 'Preparation steps are required'],
      validate: [
        (val) => Array.isArray(val) && val.length > 0,
        'At least one step is required'
      ]
    },
    cookTime: {
      type: String,
      required: [true, 'Cook time is required'],
      trim: true
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Recipe', recipeSchema);
