import { Link } from 'react-router-dom';
import { YachtGrid } from '../../../../features/yachts/components/YachtGrid/YachtGrid';
import { ALL_YACHTS } from '../../../../features/yachts/constants/mockData';
import './FeaturedSection.css';

export const FeaturedSection = () => {
  return (
    <section className="featured-section" id="featured">
      <div className="featured-container">
        <div className="featured-header">
          <div>
            <h2 className="featured-title">Featured Yachts</h2>
            <p className="featured-subtitle">
              Explore our top-rated yachts for rent, carefully selected by the
              Boatcruise review team
            </p>
          </div>
        </div>

        <YachtGrid yachts={ALL_YACHTS} limit={6} />

        <Link to="/yachts" className="see-all-link">
          See all
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
          >
            <path
              d="M5 12h14M12 5l7 7-7 7"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </div>
    </section>
  );
};
