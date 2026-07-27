import React from 'react';
import { Search, Filter, ArrowUpDown, RotateCcw } from 'lucide-react';

const SearchBar = ({
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  sortBy,
  setSortBy,
  categories = [],
  onReset
}) => {
  return (
    <div className="search-filter-card">
      <div className="search-filter-grid">
        {/* Search Input */}
        <div className="input-with-icon">
          <Search className="input-icon" size={18} />
          <input
            type="text"
            className="styled-input"
            placeholder="Search recipes by name or ingredient..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            id="search-input"
          />
        </div>

        {/* Category Dropdown */}
        <div className="input-with-icon">
          <Filter className="input-icon" size={18} />
          <select
            className="styled-select"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            id="category-select"
          >
            <option value="All">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Sort Dropdown */}
        <div className="input-with-icon">
          <ArrowUpDown className="input-icon" size={18} />
          <select
            className="styled-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            id="sort-select"
          >
            <option value="newest">Newest First</option>
            <option value="az">Alphabetical (A-Z)</option>
            <option value="za">Alphabetical (Z-A)</option>
            <option value="time_asc">Cook Time (Shortest)</option>
            <option value="time_desc">Cook Time (Longest)</option>
          </select>
        </div>

        {/* Reset Filters */}
        <button
          type="button"
          className="btn-secondary"
          onClick={onReset}
          title="Reset Filters"
          id="reset-filter-btn"
        >
          <RotateCcw size={16} />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
};

export default SearchBar;
