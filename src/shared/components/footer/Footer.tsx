import { Link } from 'react-router-dom';
import './Footer.css';

export const Footer = () => {
  const footerLinks = {
    quickLinks: [
      { name: 'Support', path: '/support' },
      { name: 'Events', path: '/events' },
      { name: 'Cookies', path: '/cookies' },
    ],
    support: [
      { name: 'How it works', path: '/how-it-works' },
      { name: 'Featured', path: '/yachts' },
      { name: 'Pricing', path: '/pricing' },
    ],
    becomeOperator: [
      { name: 'Our Story', path: '/story' },
      { name: 'Media Kit', path: '/media-kit' },
      { name: 'Blog', path: '/blog' },
    ],
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo">
              <img
                src="/assets/logo.png"
                alt="BoatCruise"
                className="footer-logo-image"
              />
              <span className="footer-logo-text">BoatCruise</span>
            </div>
            <p className="footer-tagline">
              BoatCruise - Your journey begins on the water.
            </p>
          </div>

          <div className="footer-links-group">
            <div className="footer-column">
              <h3 className="footer-column-title">Quick Links</h3>
              <ul className="footer-links-list">
                {footerLinks.quickLinks.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path} className="footer-link">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-column">
              <h3 className="footer-column-title">Support</h3>
              <ul className="footer-links-list">
                {footerLinks.support.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path} className="footer-link">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-column">
              <h3 className="footer-column-title">Become an Operator</h3>
              <ul className="footer-links-list">
                {footerLinks.becomeOperator.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path} className="footer-link">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
