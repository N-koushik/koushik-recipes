const mongoose = require('mongoose');
const Recipe = require('../models/Recipe');

// In-Memory Fallback Storage (Includes default sample recipes)
let inMemoryRecipes = [
  {
    _id: '66a1b2c3d4e5f67890123450',
    name: 'Crispy South Indian Masala Dosa',
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=80',
    category: 'Indian',
    cookTime: '30 mins',
    ingredients: [
      '2 cups Parboiled rice & 1/2 cup Urad dal',
      '1/4 tsp Fenugreek seeds (Methi)',
      'Salt to taste & Oil/Ghee for roasting',
      '4 Large potatoes, boiled & mashed',
      '1 Large onion, finely sliced',
      '2 Green chillies & 1 tbsp Mustard seeds',
      '1 tsp Turmeric powder & curry leaves',
      'Coconut chutney & Sambhar for serving'
    ],
    steps: [
      'Soak rice, urad dal, and fenugreek seeds for 6 hours, then blend into a smooth batter and ferment overnight.',
      'Heat oil in a pan, crackle mustard seeds, add curry leaves, green chillies, and sliced onions.',
      'Add turmeric powder and mashed potatoes, mix well, season with salt, and cook for 5 minutes.',
      'Heat a flat non-stick tawa, sprinkle water, wipe clean, and pour a ladleful of fermented dosa batter.',
      'Spread batter evenly in concentric circles from center to edges until very thin.',
      'Drizzle ghee around edges, cook until golden and crispy, then place a scoop of potato masala in center.',
      'Fold dosa in half and serve piping hot with fresh coconut chutney and spicy sambhar.'
    ],
    createdAt: new Date()
  },
  {
    _id: '66a1b2c3d4e5f67890123451',
    name: 'Classic Italian Creamy Carbonara',
    image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=800&q=80',
    category: 'Italian',
    cookTime: '25 mins',
    ingredients: [
      '400g Spaghetti pasta',
      '200g Guanciale or Pancetta, diced',
      '4 Large fresh egg yolks + 1 whole egg',
      '100g Pecorino Romano cheese, freshly grated',
      'Freshly cracked black pepper'
    ],
    steps: [
      'Bring a large pot of salted water to a boil and cook spaghetti until al dente.',
      'In a large skillet, cook diced guanciale over medium heat until golden and crispy.',
      'Whisk egg yolks, whole egg, and Pecorino Romano together in a bowl.',
      'Add cooked pasta into skillet with guanciale, turn off heat, and pour egg-cheese mixture while tossing rapidly.',
      'Add pasta water until a glossy sauce coats the pasta. Serve with cracked black pepper.'
    ],
    createdAt: new Date()
  },
  {
    _id: '66a1b2c3d4e5f67890123452',
    name: 'Authentic Indian Butter Chicken',
    image: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=800&q=80',
    category: 'Indian',
    cookTime: '40 mins',
    ingredients: [
      '800g Chicken thighs, cut into pieces',
      '1 cup Plain yogurt',
      '2 tbsp Garam Masala & Turmeric',
      '4 tbsp Butter & 2 tbsp Oil',
      '1 Large onion, finely chopped',
      '1.5 cups Tomato puree',
      '1/2 cup Heavy cream'
    ],
    steps: [
      'Marinate chicken in yogurt and spices for 30 minutes.',
      'Sear chicken pieces in skillet until golden, then set aside.',
      'Melt butter, sauté onions and spices, pour tomato puree and simmer for 15 minutes.',
      'Stir in heavy cream, return chicken, and simmer for 10 minutes.',
      'Garnish with fresh coriander and serve with garlic naan.'
    ],
    createdAt: new Date()
  },
  {
    _id: '66a1b2c3d4e5f67890123453',
    name: 'Crispy Avocado Veggie Tacos',
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80',
    category: 'Mexican',
    cookTime: '20 mins',
    ingredients: [
      '8 Small corn tortillas',
      '2 Ripe avocados, sliced',
      '1 cup Black beans, warmed',
      '1 cup Sweet corn, charred',
      '1/2 cup Purple cabbage, shredded',
      'Chipotle mayo & fresh lime'
    ],
    steps: [
      'Warm corn tortillas on a dry skillet.',
      'Layer tortillas with black beans and charred corn.',
      'Top with fresh sliced avocado and shredded purple cabbage.',
      'Drizzle with chipotle mayo and serve with lime wedges.'
    ],
    createdAt: new Date()
  },
  {
    _id: '66a1b2c3d4e5f67890123454',
    name: 'Japanese Tonkotsu Shoyu Ramen',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80',
    category: 'Japanese',
    cookTime: '45 mins',
    ingredients: [
      '2 packs Fresh ramen noodles',
      '4 cups Rich pork broth',
      '2 Soft-boiled marinated eggs',
      '4 Slices Chashu pork belly',
      'Nori sheets & scallions'
    ],
    steps: [
      'Heat broth until piping hot.',
      'Boil ramen noodles until chewy, then drain.',
      'Divide broth into bowls and add noodles.',
      'Top with chashu pork, soft-boiled eggs, nori, and scallions.'
    ],
    createdAt: new Date()
  },
  {
    _id: '66a1b2c3d4e5f67890123455',
    name: 'Fluffy Blueberry Pancakes',
    image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=800&q=80',
    category: 'Breakfast',
    cookTime: '15 mins',
    ingredients: [
      '2 cups All-purpose flour',
      '2 tsp Baking powder',
      '1.5 cups Milk & 1 Egg',
      '3 tbsp Butter, melted',
      '1 cup Fresh blueberries',
      'Pure maple syrup'
    ],
    steps: [
      'Whisk dry ingredients in a bowl.',
      'Mix milk, egg, and melted butter, then combine gently.',
      'Pour batter onto griddle, press blueberries into top, and flip when bubbles form.',
      'Serve warm stacked with butter and maple syrup.'
    ],
    createdAt: new Date()
  }
];

const isMongoConnected = () => mongoose.connection.readyState === 1;

// @desc    Get all recipes (search, category, sort, pagination)
const getAllRecipes = async (req, res) => {
  try {
    const { name, category, sort, page = 1, limit = 10 } = req.query;

    if (isMongoConnected()) {
      let query = {};
      if (name) query.name = { $regex: name, $options: 'i' };
      if (category && category !== 'All') query.category = { $regex: `^${category}$`, $options: 'i' };

      let sortOptions = { createdAt: -1 };
      if (sort === 'az') sortOptions = { name: 1 };
      else if (sort === 'za') sortOptions = { name: -1 };
      else if (sort === 'time_asc') sortOptions = { cookTime: 1 };
      else if (sort === 'time_desc') sortOptions = { cookTime: -1 };

      const skip = (parseInt(page) - 1) * parseInt(limit);
      const total = await Recipe.countDocuments(query);
      const recipes = await Recipe.find(query).sort(sortOptions).skip(skip).limit(parseInt(limit));

      return res.status(200).json({
        success: true,
        count: recipes.length,
        total,
        page: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)) || 1,
        recipes
      });
    }

    // In-Memory Fallback Logic
    let results = [...inMemoryRecipes];

    if (name) {
      const term = name.toLowerCase();
      results = results.filter(
        r => r.name.toLowerCase().includes(term) || r.ingredients.some(i => i.toLowerCase().includes(term))
      );
    }

    if (category && category !== 'All') {
      results = results.filter(r => r.category.toLowerCase() === category.toLowerCase());
    }

    if (sort === 'az') {
      results.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === 'za') {
      results.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sort === 'time_asc') {
      results.sort((a, b) => parseInt(a.cookTime) - parseInt(b.cookTime));
    } else if (sort === 'time_desc') {
      results.sort((a, b) => parseInt(b.cookTime) - parseInt(a.cookTime));
    } else {
      results.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    const total = results.length;
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const paginated = results.slice(skip, skip + parseInt(limit));

    res.status(200).json({
      success: true,
      count: paginated.length,
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / parseInt(limit)) || 1,
      recipes: paginated
    });
  } catch (error) {
    console.error('Error fetching recipes:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// @desc    Search recipes by name regex
const searchRecipes = async (req, res) => {
  try {
    const { name } = req.query;
    if (!name) return res.status(400).json({ message: 'Search term is required' });

    if (isMongoConnected()) {
      const recipes = await Recipe.find({ name: { $regex: name, $options: 'i' } }).sort({ createdAt: -1 });
      return res.status(200).json(recipes);
    }

    const filtered = inMemoryRecipes.filter(r => r.name.toLowerCase().includes(name.toLowerCase()));
    res.status(200).json(filtered);
  } catch (error) {
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// @desc    Get recipes by category
const getRecipesByCategory = async (req, res) => {
  try {
    const { category } = req.params;

    if (isMongoConnected()) {
      const recipes = await Recipe.find({ category: { $regex: `^${category}$`, $options: 'i' } }).sort({ createdAt: -1 });
      return res.status(200).json(recipes);
    }

    const filtered = inMemoryRecipes.filter(r => r.category.toLowerCase() === category.toLowerCase());
    res.status(200).json(filtered);
  } catch (error) {
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// @desc    Get single recipe by ID
const getRecipeById = async (req, res) => {
  try {
    const { id } = req.params;

    if (isMongoConnected()) {
      const recipe = await Recipe.findById(id);
      if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
      return res.status(200).json(recipe);
    }

    const recipe = inMemoryRecipes.find(r => r._id === id);
    if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
    res.status(200).json(recipe);
  } catch (error) {
    res.status(404).json({ message: 'Recipe not found' });
  }
};

// @desc    Create new recipe
const createRecipe = async (req, res) => {
  try {
    const { name, image, ingredients, steps, cookTime, category } = req.body;

    if (!name || !name.trim()) return res.status(400).json({ message: 'Recipe name cannot be empty' });
    if (!image || !image.trim()) return res.status(400).json({ message: 'Image URL cannot be empty' });
    if (!category || !category.trim()) return res.status(400).json({ message: 'Category cannot be empty' });
    if (!cookTime || !cookTime.trim()) return res.status(400).json({ message: 'Cook time cannot be empty' });
    if (!Array.isArray(ingredients) || ingredients.filter(i => i.trim()).length === 0) {
      return res.status(400).json({ message: 'At least one ingredient is required' });
    }
    if (!Array.isArray(steps) || steps.filter(s => s.trim()).length === 0) {
      return res.status(400).json({ message: 'At least one step is required' });
    }

    const cleanIngredients = ingredients.map(i => i.trim()).filter(Boolean);
    const cleanSteps = steps.map(s => s.trim()).filter(Boolean);

    if (isMongoConnected()) {
      const recipe = new Recipe({
        name: name.trim(),
        image: image.trim(),
        ingredients: cleanIngredients,
        steps: cleanSteps,
        cookTime: cookTime.trim(),
        category: category.trim()
      });
      const savedRecipe = await recipe.save();
      return res.status(201).json(savedRecipe);
    }

    const newRecipe = {
      _id: Date.now().toString(),
      name: name.trim(),
      image: image.trim(),
      ingredients: cleanIngredients,
      steps: cleanSteps,
      cookTime: cookTime.trim(),
      category: category.trim(),
      createdAt: new Date()
    };

    inMemoryRecipes.unshift(newRecipe);
    res.status(201).json(newRecipe);
  } catch (error) {
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// @desc    Update recipe
const updateRecipe = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, image, ingredients, steps, cookTime, category } = req.body;

    if (!name || !name.trim()) return res.status(400).json({ message: 'Recipe name cannot be empty' });
    if (!image || !image.trim()) return res.status(400).json({ message: 'Image URL cannot be empty' });
    if (!category || !category.trim()) return res.status(400).json({ message: 'Category cannot be empty' });
    if (!cookTime || !cookTime.trim()) return res.status(400).json({ message: 'Cook time cannot be empty' });
    if (!Array.isArray(ingredients) || ingredients.filter(i => i.trim()).length === 0) {
      return res.status(400).json({ message: 'At least one ingredient is required' });
    }
    if (!Array.isArray(steps) || steps.filter(s => s.trim()).length === 0) {
      return res.status(400).json({ message: 'At least one step is required' });
    }

    const cleanIngredients = ingredients.map(i => i.trim()).filter(Boolean);
    const cleanSteps = steps.map(s => s.trim()).filter(Boolean);

    if (isMongoConnected()) {
      const recipe = await Recipe.findById(id);
      if (!recipe) return res.status(404).json({ message: 'Recipe not found' });

      recipe.name = name.trim();
      recipe.image = image.trim();
      recipe.ingredients = cleanIngredients;
      recipe.steps = cleanSteps;
      recipe.cookTime = cookTime.trim();
      recipe.category = category.trim();

      const updated = await recipe.save();
      return res.status(200).json(updated);
    }

    const index = inMemoryRecipes.findIndex(r => r._id === id);
    if (index === -1) return res.status(404).json({ message: 'Recipe not found' });

    inMemoryRecipes[index] = {
      ...inMemoryRecipes[index],
      name: name.trim(),
      image: image.trim(),
      ingredients: cleanIngredients,
      steps: cleanSteps,
      cookTime: cookTime.trim(),
      category: category.trim()
    };

    res.status(200).json(inMemoryRecipes[index]);
  } catch (error) {
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// @desc    Delete recipe
const deleteRecipe = async (req, res) => {
  try {
    const { id } = req.params;

    if (isMongoConnected()) {
      const recipe = await Recipe.findById(id);
      if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
      await Recipe.findByIdAndDelete(id);
      return res.status(200).json({ message: 'Recipe removed successfully' });
    }

    const index = inMemoryRecipes.findIndex(r => r._id === id);
    if (index === -1) return res.status(404).json({ message: 'Recipe not found' });

    inMemoryRecipes.splice(index, 1);
    res.status(200).json({ message: 'Recipe removed successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

module.exports = {
  getAllRecipes,
  searchRecipes,
  getRecipesByCategory,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe
};
