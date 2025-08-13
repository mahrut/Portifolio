
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AppConstants } from '../data/constants';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = ['Home', 'About', 'Projects', 'Contact'];

  const getPath = (index) => {
    const paths = ['/', '/about', '/projects', '/contact'];
    return paths[index];
  };

  const selectedIndex = navItems.findIndex(
    (item, index) => getPath(index) === location.pathname
  );

  const handleNavClick = (index) => {
    navigate(getPath(index));
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="header">
      <div>{AppConstants.name}</div>
      <div className="desktop-nav">
        {navItems.map((item, index) => (
          <button
            key={index}
            onClick={() => handleNavClick(index)}
            className={`nav-item ${selectedIndex === index ? 'active' : ''}`}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="mobile-menu">
        <button onClick={() => setIsMobileMenuOpen(true)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        {isMobileMenuOpen && (
          <div className="absolute top-16 left-0 w-full bg-gray-800 p-4">
            {navItems.map((item, index) => (
              <button
                key={index}
                onClick={() => handleNavClick(index)}
                className={`block w-full text-left py-2 nav-item ${selectedIndex === index ? 'active' : ''}`}
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Header;
