import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../../shared/context/useAuth';
import './BookingCard.css';

interface BookingCardProps {
  pricePerHour: number;
}

export const BookingCard = ({ pricePerHour }: BookingCardProps) => {
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const handleBookNow = () => {
    if (!isLoggedIn) {
      navigate('/login');
      return;
    }
    // TODO: Navigate to booking page
    console.log('Proceed to booking:');
  };

  return (
    <div className="booking-card">
      <div className="booking-price">
        <span className="price-label">per-hour</span>
        <span className="price-amount">₦{pricePerHour.toLocaleString()}</span>
      </div>
      <p className="price-note">Final price shown at checkout</p>

      <div className="duration-section">
        <h3 className="section-title">Cruise Lagos Differently</h3>
        <div className="duration-options">
          <p className="duration-description">
            Birthdays, proposals, parties - all better on a boat. You book the
            boat and we bring the vibes!
          </p>
        </div>
      </div>

      <button className="book-now-btn" onClick={handleBookNow}>
        <img src="/assets/yachts/icons/booking-icon.png" alt="Book Now" />
        Book Now
      </button>
      <p className="charge-note">You won't be charged yet</p>

      <div className="booking-features">
        <div className="booking-feature">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
          >
            <path
              d="M22 11.08V12a10 10 0 1 1-5.93-9.14"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <polyline
              points="22 4 12 14.01 9 11.01"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Instant confirmation</span>
        </div>
        <div className="booking-feature">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
          >
            <path
              d="M22 11.08V12a10 10 0 1 1-5.93-9.14"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <polyline
              points="22 4 12 14.01 9 11.01"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Verified operator</span>
        </div>
        <div className="booking-feature">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
          >
            <path
              d="M22 11.08V12a10 10 0 1 1-5.93-9.14"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <polyline
              points="22 4 12 14.01 9 11.01"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>24h cancellation policy</span>
        </div>
      </div>
    </div>
  );
};
