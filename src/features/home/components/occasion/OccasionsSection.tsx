import { OCCASIONS } from '../../constants/mockData';
import './OccasionsSection.css';

export const OccasionsSection = () => {
  return (
    <section className="occasions-section" id="occasions">
      <div className="occasions-container">
        <div className="occasions-header">
          <h2 className="occasions-title">Find A Cruise For Any Occasion</h2>
          <p className="occasions-subtitle">
            Explore our top-rated yachts for rent, carefully selected by the
            Boatcruise review team
          </p>
        </div>

        <div className="occasions-grid">
          {OCCASIONS.map((occasion) => (
            <div key={occasion.id} className="occasion-card">
              <img
                src={occasion.image}
                alt={occasion.title}
                className="occasion-image"
              />
              <div className="occasion-overlay"></div>
              <div className="occasion-content">
                <h3 className="occasion-title">{occasion.title}</h3>
                <p className="occasion-description">{occasion.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
