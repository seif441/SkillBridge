import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Button from '../common/Button';
import { useNavigate } from 'react-router-dom';


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /* Scroll to element when hash changes */
  useEffect(() => {
    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 0);
      }
    }
  }, [location.hash]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  /* Scroll to top when clicking logo */
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    closeMenu();
  };

  /* Helper to check if a link is the current page */
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar" style={scrolled ? { background: 'rgba(255,255,255,0.95)' } : {}}>
      <div className="container">
        <Link to="/" className="navbar-logo" onClick={scrollToTop}>
          <div className="logo-icon">S</div>
          <span>Skill</span>
          <span>Bridge</span>
        </Link>

        <div className={`navbar-links ${isOpen ? 'open' : ''}`}>
          <Link
            to="/categories"
            className={isActive('/categories') ? 'nav-active' : ''}
            onClick={closeMenu}
          >
            Categories
          </Link>
          <Link
            to="/services"
            className={isActive('/services') ? 'nav-active' : ''}
            onClick={closeMenu}
          >
            Services
          </Link>
          <Link
            to="/#contact"
            className={location.hash === '#contact' ? 'nav-active' : ''}
            onClick={closeMenu}
          >
            Contact
          </Link>
        </div>

        <div className={`navbar-actions ${isOpen ? 'open' : ''}`}>
          <Button variant="ghost" size="sm" onClick={() => navigate('/login')}>
            Log In
          </Button>
          <Button variant="primary" size="sm" onClick={() => navigate('/register')}>
            Register
          </Button>
        </div>

        <button
          className={`navbar-hamburger ${isOpen ? 'active' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div
          className={`mobile-overlay ${isOpen ? 'active' : ''}`}
          onClick={closeMenu}
        ></div>
      </div>
    </nav>
  );
};

export default Navbar;
