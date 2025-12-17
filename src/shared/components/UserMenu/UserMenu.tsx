import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../types/useAuth';
import './UserMenu.css';

export const UserMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const menuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate('/home');
  };

  return (
    <div className="user-menu" ref={menuRef}>
      <button
        className="user-menu-avatar"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="User menu"
      >
        <img src="/assets/navbar/user.png" alt="User" className="avatar-icon" />
      </button>

      {isOpen && (
        <div className="user-menu-dropdown">
          <div className="user-menu-header">
            <p className="user-menu-email">{user?.email}</p>
          </div>
          <div className="user-menu-divider"></div>
          <Link
            to="/profile"
            className="user-menu-item"
            onClick={() => setIsOpen(false)}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              role="img"
              aria-hidden="true"
            >
              <path
                d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle
                cx="12"
                cy="7"
                r="4"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            Profile
          </Link>
          <Link
            to="/bookings"
            className="user-menu-item"
            onClick={() => setIsOpen(false)}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              role="img"
              aria-hidden="true"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" strokeWidth="2" />
              <path
                d="M16 2v4M8 2v4M3 10h18"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            My Bookings
          </Link>
          <div className="user-menu-divider"></div>
          <button
            className="user-menu-item user-menu-logout"
            onClick={handleLogout}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              role="img"
              aria-hidden="true"
            >
              <path
                d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Logout
          </button>
        </div>
      )}
    </div>
  );
};
