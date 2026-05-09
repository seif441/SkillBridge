import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Button from '../common/Button';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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

  /* Helper to check if a link is the current page */
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar" style={scrolled ? { background: 'rgba(255,255,255,0.95)' } : {}}>
      <div className="container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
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
          <a href="/#how-it-works" onClick={closeMenu}>How It Works</a>
          <a href="/#contact" onClick={closeMenu}>Contact</a>
        </div>

        <div className={`navbar-actions ${isOpen ? 'open' : ''}`}>
          <Button variant="ghost" size="sm" href="/login">
            Log In
          </Button>
          <Button variant="primary" size="sm" href="/register">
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
