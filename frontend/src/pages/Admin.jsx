import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import LoadingSpinner from '../components/LoadingSpinner';
import { Plus, Edit, Trash2, Search, Shield, Eye, AlertTriangle } from 'lucide-react';

const Admin = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [deleteId, setDeleteId] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  const fetchRecipes = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await axios.get('/api/recipes?limit=100');
      if (res.data && res.data.recipes) {
        setRecipes(res.data.recipes);
      } else if (Array.isArray(res.data)) {
        setRecipes(res.data);
      }
    } catch (err) {
      console.error('Admin fetch error:', err);
      setError('Failed to fetch recipes for management.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, []);

  const handleDeleteConfirm = async () => {
    if (!deleteId) return;
    try {
      await axios.delete(
  `${import.meta.env.VITE_API_URL}/api/recipes/${id}`
);
      setSuccessMsg('Recipe deleted successfully');
      setRecipes((prev) => prev.filter((r) => r._id !== deleteId));
      setDeleteId(null);
      setTimeout(() => setSuccessMsg(null), 3000);
    } catch (err) {
      console.error('Delete error:', err);
      setError('Failed to delete recipe.');
      setTimeout(() => setError(null), 3000);
    }
  };

  const filteredRecipes = recipes.filter((r) =>
    r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="admin-header">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', fontWeight: 700 }}>
            <Shield size={20} />
            <span>ADMINISTRATOR PANEL</span>
          </div>
          <h1 style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--dark)' }}>Recipe Management</h1>
        </div>

        <Link to="/add-recipe" className="btn-primary">
          <Plus size={18} />
          <span>Add New Recipe</span>
        </Link>
      </div>

      {successMsg && (
        <div className="alert-toast alert-success">
          <span>{successMsg}</span>
        </div>
      )}

      {error && (
        <div className="alert-toast alert-error">
          <span>{error}</span>
        </div>
      )}

      {/* Admin Search Bar */}
      <div className="search-filter-card" style={{ marginBottom: '1.5rem' }}>
        <div className="input-with-icon">
          <Search className="input-icon" size={18} />
          <input
            type="text"
            className="styled-input"
            placeholder="Search by recipe title or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Table Content */}
      {loading ? (
        <LoadingSpinner message="Loading admin table..." />
      ) : filteredRecipes.length === 0 ? (
        <div className="empty-state">
          <p style={{ color: 'var(--text-muted)' }}>No recipes found matching your filter.</p>
        </div>
      ) : (
        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Recipe</th>
                <th>Category</th>
                <th>Cook Time</th>
                <th>Ingredients</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecipes.map((recipe) => (
                <tr key={recipe._id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <img
                        src={recipe.image || "https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&w=800&q=80"}
                        alt={recipe.name}
                        className="admin-recipe-thumb"
                      />
                      <div>
                        <div style={{ fontWeight: 700, color: 'var(--dark)', fontSize: '1rem' }}>
                          {recipe.name}
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                          ID: {recipe._id}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="recipe-count-badge">{recipe.category}</span>
                  </td>
                  <td style={{ fontWeight: 600, color: 'var(--dark-muted)' }}>
                    {recipe.cookTime}
                  </td>
                  <td style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    {recipe.ingredients ? `${recipe.ingredients.length} items` : '0 items'}
                  </td>
                  <td>
                    <div className="admin-action-btns">
                      <Link
                        to={`/recipe/${recipe._id}`}
                        className="btn-secondary"
                        style={{ padding: '0.4rem 0.75rem', fontSize: '0.85rem' }}
                        title="View"
                      >
                        <Eye size={15} />
                      </Link>

                      <Link
                        to={`/edit-recipe/${recipe._id}`}
                        className="btn-secondary"
                        style={{ padding: '0.4rem 0.75rem', fontSize: '0.85rem', color: 'var(--primary)', borderColor: 'var(--primary-light)' }}
                        title="Edit"
                      >
                        <Edit size={15} />
                      </Link>

                      <button
                        type="button"
                        className="btn-danger"
                        style={{ padding: '0.4rem 0.75rem', fontSize: '0.85rem' }}
                        onClick={() => setDeleteId(recipe._id)}
                        title="Delete"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(15, 23, 42, 0.6)',
          backdropFilter: 'blur(4px)',
          zIndex: 200,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.5rem'
        }}>
          <div className="form-card" style={{ maxWidth: '450px', textAlign: 'center', padding: '2rem' }}>
            <div style={{ background: '#FEE2E2', width: '56px', height: '56px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', color: '#EF4444' }}>
              <AlertTriangle size={28} />
            </div>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.5rem' }}>
              Delete Recipe?
            </h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
              Are you sure you want to permanently delete this recipe? This action cannot be undone.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
              <button className="btn-secondary" onClick={() => setDeleteId(null)}>
                Cancel
              </button>
              <button className="btn-danger" onClick={handleDeleteConfirm}>
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
