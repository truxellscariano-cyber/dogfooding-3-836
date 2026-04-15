import React from 'react';
import { useProductStore } from '../store/useProductStore';

export const FilterBar: React.FC = () => {
  const { filters, setFilters } = useProductStore();

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters({ category: e.target.value });
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters({ searchQuery: e.target.value });
  };

  const handleMinPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters({ minPrice: Number(e.target.value) || 0 });
  };

  const handleMaxPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters({ maxPrice: Number(e.target.value) || Infinity });
  };

  return (
    <div className="filter-bar">
      <div className="filter-group">
        <label>Search:</label>
        <input
          type="text"
          value={filters.searchQuery}
          onChange={handleSearchChange}
          placeholder="Search products..."
        />
      </div>

      <div className="filter-group">
        <label>Category:</label>
        <select value={filters.category} onChange={handleCategoryChange}>
          <option value="all">All Categories</option>
          <option value="electronics">Electronics</option>
          <option value="sports">Sports</option>
          <option value="home">Home</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Min Price:</label>
        <input
          type="number"
          value={filters.minPrice}
          onChange={handleMinPriceChange}
          min="0"
        />
      </div>

      <div className="filter-group">
        <label>Max Price:</label>
        <input
          type="number"
          value={filters.maxPrice === Infinity ? '' : filters.maxPrice}
          onChange={handleMaxPriceChange}
          min="0"
          placeholder="No limit"
        />
      </div>
    </div>
  );
};
