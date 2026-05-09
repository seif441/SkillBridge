import React, { useState, useEffect } from 'react';
import Button from '../common/Button';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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

  return (
    <nav className="navbar" style={scrolled ? { background: 'rgba(15,23,42,0.95)' } : {}}>
      <div className="container">
        <a href="/" className="navbar-logo">
          <div className="logo-icon">S</div>
          <span>Skill</span>
          <span>Bridge</span>
        </a>

        <div className={`navbar-links ${isOpen ? 'open' : ''}`}>
          <a href="#categories" onClick={closeMenu}>Categories</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#how-it-works" onClick={closeMenu}>How It Works</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </div>

        <div className={`navbar-actions ${isOpen ? 'open' : ''}`}>
          <Button variant="ghost" size="sm" onClick={closeMenu}>
            Log In
          </Button>
          <Button variant="primary" size="sm" onClick={closeMenu}>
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
