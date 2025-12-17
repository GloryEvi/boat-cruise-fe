import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../types/useAuth';
import { UserMenu } from '../UserMenu/UserMenu';
import './Navbar.css';

export const Navbar = () => {
  const location = useLocation();
  const { isLoggedIn } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLUListElement>(null);

  const navLinks = [
    { name: 'Home', path: '/home' },
    { name: 'About Us', section: 'occasions' },
    { name: 'Featured', section: 'featured' },
    { name: 'How it works', section: 'how-it-works' },
  ];

  const isActive = (path: string) => location.pathname === path;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isMobileMenuOpen &&
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target as Node) &&
        !(event.target as HTMLElement).closest('.mobile-menu-toggle')
      ) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMobileMenuOpen]);

  const handleNavClick = (e: React.MouseEvent, link: (typeof navLinks)[0]) => {
    if (link.section) {
      e.preventDefault();
      const section = document.getElementById(link.section);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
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
