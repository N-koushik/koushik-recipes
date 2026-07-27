import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Utensils, Home, Heart, Shield, PlusCircle } from 'lucide-react';

const Navbar = ({ favoriteCount = 0 }) => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="navbar-header">
      <div className="navbar-container">
        <Link to="/" className="nav-brand">
          <div className="brand-icon">
            <Utensils size={22} />
          </div>
          <div>
            KOUSHIK <span className="brand-highlight"> RECIPES</span>
          </div>
        </Link>

        <nav>
          <ul className="nav-links">
            <li>
              <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
                <Home size={18} />
                <span>Home</span>
              </Link>
            </li>

            <li>
              <Link to="/favorites" className={`nav-link ${isActive('/favorites') ? 'active' : ''}`}>
                <Heart size={18} />
                <span>Favorites</span>
                {favoriteCount > 0 && (
                  <span style={{
                    background: '#EF4444',
                    color: 'white',
                    borderRadius: '50%',
                    padding: '2px 7px',
                    fontSize: '0.75rem',
                    fontWeight: 'bold',
                    marginLeft: '4px'
                  }}>
                    {favoriteCount}
                  </span>
                )}
              </Link>
            </li>

            <li>
              <Link to="/admin" className={`nav-link ${isActive('/admin') ? 'active' : ''}`}>
                <Shield size={18} />
                <span>Admin</span>
              </Link>
            </li>

            <li>
              <Link to="/add-recipe" className="add-recipe-btn">
                <PlusCircle size={18} />
                <span>Add Recipe</span>
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
