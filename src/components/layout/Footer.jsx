import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="/" className="navbar-logo">
              <div className="logo-icon">S</div>
              <span>Skill</span>
              <span style={{
                background: 'linear-gradient(135deg, #6366F1, #06B6D4)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>Bridge</span>
            </a>
            <p>
              Connecting talented professionals with clients who need their expertise.
              Find the perfect match for your project today.
            </p>
            <div className="footer-socials">
              <a href="#" className="footer-social-link" aria-label="Twitter">
                𝕏
              </a>
              <a href="#" className="footer-social-link" aria-label="LinkedIn">
                in
              </a>
              <a href="#" className="footer-social-link" aria-label="GitHub">
                ⌂
              </a>
              <a href="#" className="footer-social-link" aria-label="Instagram">
                ✦
              </a>
            </div>
          </div>

          <div className="footer-column">
            <h4>Platform</h4>
            <a href="#">Browse Services</a>
            <a href="#">How It Works</a>
            <a href="#">Pricing</a>
            <a href="#">Enterprise</a>
            <a href="#">API</a>
          </div>

          <div className="footer-column">
            <h4>Company</h4>
            <a href="#">About Us</a>
            <a href="#">Careers</a>
            <a href="#">Blog</a>
            <a href="#">Press Kit</a>
            <a href="#">Contact</a>
          </div>

          <div className="footer-column">
            <h4>Support</h4>
            <a href="#">Help Center</a>
            <a href="#">Community</a>
            <a href="#">Trust & Safety</a>
            <a href="#">Partners</a>
            <a href="#">Developers</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} SkillBridge. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
