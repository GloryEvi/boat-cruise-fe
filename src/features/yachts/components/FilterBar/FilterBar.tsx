import type { FilterOptions } from '../../types/yacht.types';
import './FilterBar.css';

interface FilterBarProps {
  filters: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void;
  totalResults: number;
  showingResults: number;
}

export const FilterBar = ({ filters, onFilterChange }: FilterBarProps) => {
  return (
    <div className="filter-bar">
      <div className="filter-left">
        <select
          className="filter-select"
          value={filters.capacity}
          onChange={(e) =>
            onFilterChange({ ...filters, capacity: e.target.value })
          }
        >
          <option value="">All Capacities</option>
          <option value="1-12">Up to 12 people</option>
          <option value="13-20">13-20 people</option>
          <option value="21-30">21-30 people</option>
          <option value="31+">31+ people</option>
        </select>

        <div className="price-inputs">
          <input
            type="number"
            className="filter-input"
            placeholder="Min price"
            value={filters.minPrice || ''}
            onChange={(e) =>
              onFilterChange({ ...filters, minPrice: Number(e.target.value) })
            }
          />
          <input
            type="number"
            className="filter-input"
            placeholder="Max price"
            value={filters.maxPrice || ''}
            onChange={(e) =>
              onFilterChange({ ...filters, maxPrice: Number(e.target.value) })
            }
          />
        </div>
      </div>

      <select
        className="filter-select sort-select"
        value={filters.sortBy}
        onChange={(e) => onFilterChange({ ...filters, sortBy: e.target.value })}
      >
        <option value="price-low">Price: Low to High</option>
        <option value="price-high">Price: High to Low</option>
        <option value="rating">Highest Rated</option>
      </select>
    </div>
  );
};
