import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../types/useAuth';
import { UserMenu } from '../UserMenu/UserMenu';
import './InternalNavbar.css';

export const InternalNavbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLUListElement>(null);
  const location = useLocation();
  const { isLoggedIn } = useAuth();

  const navLinks = [
    { name: 'Home', path: '/home' },
    { name: 'About Us', path: '/home#occasions' },
    { name: 'My bookings', path: '/bookings' },
  ];

  const isActive = (path: string) => location.pathname === path;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isMobileMenuOpen &&
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target as Node) &&
        !(event.target as HTMLElement).closest('.internal-mobile-menu-toggle')
      ) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMobileMenuOpen]);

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
