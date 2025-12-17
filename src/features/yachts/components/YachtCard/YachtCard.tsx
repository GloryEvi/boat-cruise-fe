import { Link } from 'react-router-dom';
import type { Yacht } from '../../types/yacht.types';
import './YachtCard.css';

interface YachtCardProps {
  yacht: Yacht;
}

export const YachtCard = ({ yacht }: YachtCardProps) => {
  return (
    <div className="yacht-listing-card">
      <div className="yacht-listing-image-container">
        <img
          src={yacht.image}
          alt={yacht.name}
          className="yacht-listing-image"
        />
      </div>

      <div className="yacht-listing-details">
        <h3 className="yacht-listing-name">{yacht.name}</h3>

        <div className="yacht-listing-rating">
          <span className="rating-star">⭐</span>
          <span className="rating-value">{yacht.rating}</span>
          <span className="rating-count">• ({yacht.reviewsCount} reviews)</span>
        </div>

        <p className="yacht-listing-info">
          Capacity:{yacht.capacity} Guest • {yacht.location}
        </p>

        <div className="yacht-listing-footer">
          <div className="yacht-listing-price">
            <span className="price-amount">
              ₦{yacht.pricePerHour.toLocaleString()}
            </span>
            <span className="price-period">/hour</span>
          </div>

          <Link to={`/yachts/${yacht.id}`} className="view-details-btn">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};
