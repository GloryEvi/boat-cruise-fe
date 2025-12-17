import { Link } from 'react-router-dom';
import './HowItWorksSection.css';

export const HowItWorksSection = () => {
  const steps = [
    {
      number: 1,
      title: 'Search & Discover',
      description:
        'Browse verified boats and operators with transparent pricing.',
    },
    {
      number: 2,
      title: 'Compare & Choose',
      description:
        'Review details, read ratings, and select your perfect cruise.',
    },
    {
      number: 3,
      title: 'Book Securely',
      description:
        'Complete your booking with secure payment and instant confirmation.',
    },
    {
      number: 4,
      title: 'Enjoy Your Cruise',
      description:
        'Arrive at the jetty and experience an unforgettable time on the water.',
    },
  ];

  return (
    <section className="how-it-works-section" id="how-it-works">
      <div className="how-it-works-container">
        <div className="how-it-works-content">
          <div className="how-it-works-left">
            <h2 className="how-it-works-title">
              How to Sail, Spend, and Stay Connected with Boat Cruises
            </h2>
            <p className="how-it-works-subtitle">
              Discover the perfect blend of adventure, leisure and connection on
              every wave
            </p>
            <img
              src="/assets/home/how-it-works.png"
              alt="Boat cruise"
              className="how-it-works-image"
            />
          </div>

          <div className="how-it-works-right">
            <div className="steps-list">
              {steps.map((step) => (
                <div key={step.number} className="step-item">
                  <div className="step-number">{step.number}</div>
                  <div className="step-content">
                    <h3 className="step-title">{step.title}</h3>
                    <p className="step-description">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link to="/signup" className="get-started-btn">
              Get started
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
        </div>
      </div>
    </section>
  );
};
