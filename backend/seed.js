const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Recipe = require('./models/Recipe');

dotenv.config();

const sampleRecipes = [
  {
    name: "Crispy South Indian Masala Dosa",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=80",
    category: "Indian",
    cookTime: "30 mins",
    ingredients: [
      "2 cups Parboiled rice & 1/2 cup Urad dal (black gram)",
      "1/4 tsp Fenugreek seeds (Methi)",
      "Salt to taste & Oil/Ghee for roasting",
      "4 Large potatoes, boiled & mashed",
      "1 Large onion, finely sliced",
      "2 Green chillies & 1 tbsp Mustard seeds",
      "1 tsp Turmeric powder & curry leaves",
      "Coconut chutney & Sambhar for serving"
    ],
    steps: [
      "Soak rice, urad dal, and fenugreek seeds for 6 hours, then blend into a smooth batter and ferment overnight.",
      "Heat oil in a pan, crackle mustard seeds, add curry leaves, green chillies, and sliced onions.",
      "Add turmeric powder and mashed potatoes, mix well, season with salt, and cook for 5 minutes for potato masala.",
      "Heat a flat non-stick tawa, sprinkle water, wipe clean, and pour a ladleful of fermented dosa batter.",
      "Spread batter evenly in concentric circles from center to edges until very thin.",
      "Drizzle ghee around edges, cook until golden and crispy, then place a scoop of potato masala in the center.",
      "Fold dosa in half and serve piping hot with fresh coconut chutney and spicy sambhar."
    ]
  },
  {
    name: "Classic Italian Creamy Carbonara",
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=800&q=80",
    category: "Italian",
    cookTime: "25 mins",
    ingredients: [
      "400g Spaghetti pasta",
      "200g Guanciale or Pancetta, diced",
      "4 Large fresh egg yolks + 1 whole egg",
      "100g Pecorino Romano cheese, freshly grated",
      "Freshly cracked black pepper",
      "Sea salt for pasta water"
    ],
    steps: [
      "Bring a large pot of salted water to a rolling boil and cook spaghetti until al dente.",
      "In a large skillet, cook diced guanciale over medium heat until crispy and golden brown.",
      "Whisk egg yolks, whole egg, and grated Pecorino Romano together in a bowl until smooth.",
      "Reserve 1 cup of starchy pasta water, then drain spaghetti.",
      "Add cooked pasta into skillet with guanciale, turn off heat, and pour egg-cheese mixture while tossing rapidly.",
      "Add pasta water spoonful by spoonful until a glossy, velvety sauce coats every strand.",
      "Serve hot with generous cracked black pepper and extra Pecorino cheese."
    ]
  },
  {
    name: "Authentic Indian Butter Chicken",
    image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=800&q=80",
    category: "Indian",
    cookTime: "40 mins",
    ingredients: [
      "800g Chicken thighs, cut into bite-sized pieces",
      "1 cup Plain yogurt",
      "2 tbsp Garam Masala & 1 tbsp Turmeric",
      "4 tbsp Unsalted butter & 2 tbsp Oil",
      "1 Large onion, finely chopped",
      "2 tbsp Ginger-garlic paste",
      "1.5 cups Tomato puree",
      "1/2 cup Heavy cream",
      "Fresh coriander for garnish"
    ],
    steps: [
      "Marinate chicken in yogurt, lemon juice, turmeric, and spices for at least 30 minutes.",
      "Sear marinated chicken pieces in a skillet over high heat until slightly charred, then set aside.",
      "Melt butter in the same pan, saute onions until translucent, then add ginger-garlic paste and spices.",
      "Pour tomato puree and simmer for 15 minutes until sauce thickens.",
      "Blend sauce until velvety smooth, return to skillet, and stir in heavy cream.",
      "Add cooked chicken back into the gravy and simmer for 10 minutes until chicken is tender.",
      "Garnish with fresh coriander and serve alongside warm garlic naan or basmati rice."
    ]
  },
  {
    name: "Crispy Avocado Veggie Tacos",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80",
    category: "Mexican",
    cookTime: "20 mins",
    ingredients: [
      "8 Small corn tortillas",
      "2 Ripe avocados, sliced",
      "1 cup Black beans, rinsed & warmed",
      "1 cup Sweet corn kernels, charred",
      "1/2 cup Purple cabbage, finely shredded",
      "1/4 cup Fresh cilantro",
      "1 Lime, cut into wedges",
      "Spicy chipotle mayo or crema"
    ],
    steps: [
      "Warm corn tortillas on a dry skillet until pliable and lightly toasted.",
      "Layer each tortilla with warm black beans and charred corn.",
      "Top with sliced fresh avocado and shredded purple cabbage for crunch.",
      "Drizzle with chipotle mayo and sprinkle chopped cilantro.",
      "Serve with fresh lime wedges on the side."
    ]
  },
  {
    name: "Japanese Tonkotsu Shoyu Ramen",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80",
    category: "Japanese",
    cookTime: "45 mins",
    ingredients: [
      "2 packs Fresh ramen noodles",
      "4 cups Rich pork or chicken ramen broth",
      "2 Soft-boiled marinated eggs (Ajitsuke Tamago)",
      "4 Slices Chashu pork belly",
      "1/2 cup Bamboo shoots (Menma)",
      "2 Nori seaweeds sheets",
      "Chopped scallions & sesame oil"
    ],
    steps: [
      "Heat broth in a pot until piping hot and season with shoyu tare sauce.",
      "Boil ramen noodles according to package instructions until chewy.",
      "Divide hot broth into large ramen bowls and add drained noodles.",
      "Arrange chashu pork, halved soft-boiled eggs, menma, and nori sheets on top.",
      "Finish with green scallions and a drizzle of toasted sesame oil before serving."
    ]
  },
  {
    name: "Fluffy Blueberry Pancakes",
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=800&q=80",
    category: "Breakfast",
    cookTime: "15 mins",
    ingredients: [
      "2 cups All-purpose flour",
      "2 tsp Baking powder & 1/2 tsp Baking soda",
      "2 tbsp Sugar",
      "1.5 cups Milk",
      "1 Large egg",
      "3 tbsp Butter, melted",
      "1 cup Fresh blueberries",
      "Pure maple syrup & butter for serving"
    ],
    steps: [
      "Whisk flour, baking powder, baking soda, and sugar in a large mixing bowl.",
      "In another bowl, whisk milk, egg, and melted butter.",
      "Combine wet and dry ingredients gently until just mixed (do not overmix).",
      "Heat a lightly oiled griddle over medium heat. Pour 1/4 cup batter for each pancake.",
      "Press fresh blueberries into uncooked top, flip when bubbles form, and cook until golden brown.",
      "Stack high, top with a pat of butter, and pour warm maple syrup."
    ]
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/recipefinder');
    console.log('Connected to MongoDB for seeding...');
    await Recipe.deleteMany({});
    console.log('Cleared existing recipes.');
    const created = await Recipe.insertMany(sampleRecipes);
    console.log(`Successfully seeded ${created.length} recipes!`);
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDB();
