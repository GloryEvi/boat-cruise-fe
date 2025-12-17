import { useState } from 'react';
import { Link } from 'react-router-dom';
import { InternalLayout } from '../../../shared/layout/InternalLayout';
import { YachtGrid } from '../components/YachtGrid/YachtGrid';
import { FilterBar } from '../components/FilterBar/FilterBar';
import { ALL_YACHTS } from '../constants/mockData';
import type { FilterOptions } from '../types/yacht.types';
import './FeaturedYachtsPage.css';

export const FeaturedYachtsPage = () => {
  const [filters, setFilters] = useState<FilterOptions>({
    capacity: '',
    minPrice: 0,
    maxPrice: 0,
    sortBy: 'price-low',
  });

  // Filter and sort yachts
  let filteredYachts = [...ALL_YACHTS];

  if (filters.minPrice > 0) {
    filteredYachts = filteredYachts.filter(
      (y) => y.pricePerHour >= filters.minPrice
    );
  }
  if (filters.maxPrice > 0) {
    filteredYachts = filteredYachts.filter(
      (y) => y.pricePerHour <= filters.maxPrice
    );
  }

  if (filters.capacity) {
    if (filters.capacity === '31+') {
      filteredYachts = filteredYachts.filter((y) => y.capacity >= 31);
    } else {
      const parts = filters.capacity.split('-').map(Number);
      const [min, max] = parts;

      if (parts.length === 2 && !parts.some(isNaN)) {
        filteredYachts = filteredYachts.filter(
          (y) => y.capacity >= min && y.capacity <= max
        );
      }
    }
  }

  if (filters.sortBy === 'price-low') {
    filteredYachts.sort((a, b) => a.pricePerHour - b.pricePerHour);
  } else if (filters.sortBy === 'price-high') {
    filteredYachts.sort((a, b) => b.pricePerHour - a.pricePerHour);
  } else if (filters.sortBy === 'rating') {
    filteredYachts.sort((a, b) => b.rating - a.rating);
  }

  return (
    <InternalLayout>
      <div className="featured-yachts-page">
        <div className="featured-yachts-container">
          <Link to="/home" className="go-back-link">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <path
                d="M19 12H5M12 19l-7-7 7-7"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Go back
          </Link>

          <FilterBar
            filters={filters}
            onFilterChange={setFilters}
            totalResults={ALL_YACHTS.length}
            showingResults={filteredYachts.length}
          />

          <div className="featured-yachts-header">
            <h1 className="featured-yachts-title">Featured Yachts</h1>
            <p className="featured-yachts-count">
              Showing {filteredYachts.length} of {ALL_YACHTS.length}
            </p>
          </div>

          <YachtGrid yachts={filteredYachts} />
        </div>
      </div>
    </InternalLayout>
  );
};
