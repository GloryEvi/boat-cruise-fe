import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../types/useAuth';
import { UserMenu } from '../UserMenu/UserMenu';
import { useActiveRoute, useClickOutside } from '../../hooks/useNavigation';
import './Navbar.css';

export const Navbar = () => {
  const { isLoggedIn } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLUListElement>(null);

  const isActive = useActiveRoute();

  useClickOutside(
    mobileMenuRef,
    isMobileMenuOpen,
    () => setIsMobileMenuOpen(false),
    '.mobile-menu-toggle'
  );

  const navLinks = [
    { name: 'Home', path: '/home' },
    { name: 'About Us', section: 'occasions' },
    { name: 'Featured', section: 'featured' },
    { name: 'How it works', section: 'how-it-works' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent, link: (typeof navLinks)[0]) => {
    if (link.section) {
      e.preventDefault();
      const section = document.getElementById(link.section);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-container">
        <div className="navbar-left">
          <Link to="/home" className="navbar-logo">
            <img
              src="/assets/logo.png"
              alt="BoatCruise"
              className="logo-image"
            />
            <span className="logo-text">BoatCruise</span>
          </Link>

          <button
            className="mobile-menu-toggle"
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
          className={`navbar-links ${isMobileMenuOpen ? 'mobile-open' : ''}`}
        >
          {navLinks.map((link) => (
            <li key={link.path || link.section}>
              {link.section ? (
                <a
                  href={`#${link.section}`}
                  className="nav-link"
                  onClick={(e) => handleNavClick(e, link)}
                >
                  {link.name}
                </a>
              ) : (
                <Link
                  to={link.path!}
                  className={`nav-link ${isActive(link.path!) ? 'active' : ''}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              )}
            </li>
          ))}
        </ul>

        <div className="navbar-right">
          {isLoggedIn ? (
            <UserMenu />
          ) : (
            <Link to="/signup" className="navbar-cta">
              <img
                src="/assets/navbar/user.png"
                alt="User"
                className="user-icon"
              />
              <span>Get Started</span>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};
