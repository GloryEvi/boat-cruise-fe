import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { InternalLayout } from '../../../shared/layout/InternalLayout';
import { ImageGallery } from '../components/ImageGallery/ImageGallery';
import { BookingCard } from '../components/BookingCard/BookingCard';
import { HostInfo } from '../components/HostInfo/HostInfo';
import { MOCK_YACHT_DETAILS } from '../constants/mockData';
import './YachtDetailsPage.css';

export const YachtDetailsPage = () => {
  const { id } = useParams();
  console.log('Yacht ID:', id); // TODO: Fetch yacht by id from API
  const [showFullDescription, setShowFullDescription] = useState(false);
  const yacht = MOCK_YACHT_DETAILS;

  const shortDescription = yacht.description.slice(0, 200) + '...';

  const includedIcons: Record<string, React.ReactNode> = {
    'Experienced captain & crew': (
      <img
        src="/assets/yachts/icons/captain-crews.png"
        alt="Captain & Crew"
        className="included-icon"
      />
    ),
    'Bottle water & ice': (
      <img
        src="/assets/yachts/icons/water-ice.png"
        alt="Water & Ice"
        className="included-icon"
      />
    ),
    'Floating mat & swim equipments': (
      <img
        src="/assets/yachts/icons/swim-equipment.png"
        alt="Swim Equipment"
        className="included-icon"
      />
    ),
    'Bluetooth sound system': (
      <img
        src="/assets/yachts/icons/sound-system.png"
        alt="Sound System"
        className="included-icon"
      />
    ),
    'Safety equipments': (
      <img
        src="/assets/yachts/icons/safety-equipment.png"
        alt="Safety Equipment"
        className="included-icon"
      />
    ),
  };

  return (
    <InternalLayout>
      <div className="yacht-details-page">
        <div className="yacht-details-container">
          <Link to="/yachts" className="go-back-link">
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

          <div className="yacht-header">
            <h1 className="yacht-title">{yacht.name}</h1>
            <p className="yacht-location">• {yacht.location}</p>
          </div>

          <ImageGallery images={yacht.images} yachtName={yacht.name} />

          <div className="yacht-content">
            <div className="yacht-main">
              <section className="about-section">
                <h2 className="section-title">
                  About {yacht.name.split(' ')[1]} Yacht
                </h2>
                <p className="section-text">
                  {showFullDescription ? yacht.description : shortDescription}
                  {!showFullDescription && (
                    <button
                      className="read-more-btn"
                      onClick={() => setShowFullDescription(true)}
                    >
                      Read All
                    </button>
                  )}
                </p>
              </section>

              <section className="included-section">
                <h2 className="section-title">What is included</h2>
                <div className="included-grid">
                  {yacht.included.map((item: string, index: number) => (
                    <div key={index} className="included-item">
                      <div className="included-icon-wrapper">
                        {includedIcons[item] ||
                          includedIcons['Safety equipments']}
                      </div>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="policy-section">
                <h2 className="section-title">Cancellation Policy</h2>
                <p className="policy-text">
                  <strong>Grace Period:</strong>{' '}
                  {yacht.cancellationPolicy.description}
                </p>
              </section>

              <HostInfo host={yacht.host} rating={yacht.rating} />
            </div>

            <div className="yacht-sidebar">
              <BookingCard pricePerHour={yacht.pricePerHour} />
            </div>
          </div>
        </div>
      </div>
    </InternalLayout>
  );
};
