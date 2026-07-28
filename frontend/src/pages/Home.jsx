import React, { useState, useEffect } from 'react';
import axios from 'axios';
import SearchBar from '../components/SearchBar';
import RecipeCard from '../components/RecipeCard';
import LoadingSpinner from '../components/LoadingSpinner';
import Pagination from '../components/Pagination';
import { ChefHat, Frown } from 'lucide-react';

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

const Home = ({ favorites = [], onToggleFavorite }) => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filters State
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('newest');

  // Pagination State
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const fetchRecipes = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/recipes`, {
        params: {
          name: searchTerm || undefined,
          category: selectedCategory !== 'All' ? selectedCategory : undefined,
          sort: sortBy,
          page,
          limit: 10
        }
      });

      if (response.data && response.data.recipes) {
        setRecipes(response.data.recipes);
        setTotal(response.data.total || 0);
        setTotalPages(response.data.totalPages || 1);
      } else if (Array.isArray(response.data)) {
        setRecipes(response.data);
        setTotal(response.data.length);
        setTotalPages(1);
      }
    } catch (err) {
      console.error('Error fetching recipes:', err);
      setError('Failed to load recipes from backend server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Reset to page 1 when search or filters change
    setPage(1);
  }, [searchTerm, selectedCategory, sortBy]);

  useEffect(() => {
    fetchRecipes();
  }, [searchTerm, selectedCategory, sortBy, page]);

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setSortBy('newest');
    setPage(1);
  };

  return (
    <div>
      {/* Hero Banner */}
      <section className="hero-banner">
        <div className="hero-content">
          <div className="hero-tag">
            <ChefHat size={16} />
            <span>Master Culinary Arts</span>
          </div>
          <h1 className="hero-title">
            Discover & Cook Extraordinary Recipes Daily.
          </h1>
          <p className="hero-subtitle">
            Explore curated step-by-step cooking guides, authentic world cuisines, and save your personal favorite dishes effortlessly.
          </p>
        </div>
      </section>

      {/* Search & Filtering Component */}
      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        sortBy={sortBy}
        setSortBy={setSortBy}
        categories={CATEGORIES}
        onReset={handleResetFilters}
      />

      {/* Catalog Header */}
      <div className="catalog-header">
        <h2 className="catalog-title">Explore Recipes</h2>
        <span className="recipe-count-badge">{total} Recipes Found</span>
      </div>

      {/* Content Rendering */}
      {loading ? (
        <LoadingSpinner message="Fetching delicious recipes..." />
      ) : error ? (
        <div className="empty-state">
          <p style={{ color: '#EF4444', fontWeight: 600, fontSize: '1.1rem' }}>{error}</p>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Make sure backend server is running on port 5000.</p>
        </div>
      ) : recipes.length === 0 ? (
        <div className="empty-state">
          <Frown className="empty-icon" />
          <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.5rem' }}>No recipes found</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
            We couldn't find any recipes matching your search criteria.
          </p>
          <button className="btn-primary" onClick={handleResetFilters}>
            Clear All Filters
          </button>
        </div>
      ) : (
        <>
          <div className="recipe-grid">
            {recipes.map((recipe) => (
              <RecipeCard
                key={recipe._id}
                recipe={recipe}
                isFavorite={favorites.some((fav) => fav._id === recipe._id)}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>

          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={(newPage) => setPage(newPage)}
          />
        </>
      )}
    </div>
  );
};

export default Home;
