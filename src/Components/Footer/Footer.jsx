import React from 'react';
import './Footer.css'; // Import the styling

const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="footer-content">
        
        {/* --- 1. Company Info / Brand --- */}
        <div className="footer-section brand-info">
          <h3>Metavara Technologies</h3>
          <p>Innovating the future, today.</p>
          <div className="social-links">
            <a href="#facebook" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
            <a href="#twitter" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
            <a href="#linkedin" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
          </div>
        </div>

        {/* --- 2. Quick Links --- */}
        <div className="footer-section quick-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#careers">Careers</a></li>
          </ul>
        </div>

        {/* --- 3. Support Links --- */}
        <div className="footer-section support-links">
          <h4>Support</h4>
          <ul>
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#contact">Contact Support</a></li>
            <li><a href="#privacy">Privacy Policy</a></li>
            <li><a href="#terms">Terms of Service</a></li>
          </ul>
        </div>

        {/* --- 4. Contact Info --- */}
        <div className="footer-section contact-info">
          <h4>Get in Touch</h4>
          <p>Email: info@metavaratechnologies.com</p>
          <p>Phone: +91 9876543212</p>
          <p>Address: Tech Hub, City, Bangalore</p>
        </div>

      </div>

      {/* --- Copyright Bar --- */}
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Metavara Technologies. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;

/* NOTE: This example uses Font Awesome icons (i tags). 
   You would need to install Font Awesome (e.g., `npm install @fortawesome/fontawesome-free`) 
   or use SVG/image icons for the social links.
*/