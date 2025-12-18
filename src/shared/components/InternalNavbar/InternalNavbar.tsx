import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../types/useAuth';
import { UserMenu } from '../UserMenu/UserMenu';
import { useActiveRoute, useClickOutside } from '../../hooks/useNavigation';
import './InternalNavbar.css';

export const InternalNavbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLUListElement>(null);
  const { isLoggedIn } = useAuth();

  const isActive = useActiveRoute();

  useClickOutside(
    mobileMenuRef,
    isMobileMenuOpen,
    () => setIsMobileMenuOpen(false),
    '.internal-mobile-menu-toggle'
  );

  const navLinks = [
    { name: 'Home', path: '/home' },
    { name: 'About Us', path: '/home#occasions' },
    { name: 'My bookings', path: '/bookings' },
  ];

  return (
    <nav className="internal-navbar">
      <div className="internal-navbar-container">
        <div className="internal-navbar-left">
          <Link to="/home" className="internal-navbar-logo">
            <img
              src="/assets/logo.png"
              alt="BoatCruise"
              className="internal-logo-image"
            />
            <span className="internal-logo-text">BoatCruise</span>
          </Link>

          <button
            className="internal-mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <path
                d="M3 12h18M3 6h18M3 18h18"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <ul
          ref={mobileMenuRef}
          className={`internal-navbar-links ${isMobileMenuOpen ? 'mobile-open' : ''}`}
        >
          {navLinks.map((link) => (
            <li key={link.path}>
              <Link
                to={link.path}
                className={`internal-nav-link ${isActive(link.path) ? 'active' : ''}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        <div className="internal-navbar-right">
          {isLoggedIn ? (
            <UserMenu />
          ) : (
            <Link to="/signup" className="internal-navbar-cta">
              <img
                src="/assets/navbar/user.png"
                alt="User"
                className="internal-cta-icon"
              />
              <span>Get Started</span>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};
