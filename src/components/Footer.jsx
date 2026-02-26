import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer bg-dark">
            <div className="footer-container">
                <div className="footer-logo">
                    MOTORS<span className="accent">.</span>
                </div>
                <div className="footer-links">
                    <a href="#privacy">Privacy Policy</a>
                    <a href="#terms">Terms of Service</a>
                    <a href="#contact">Contact</a>
                </div>
                <div className="footer-copy">
                    &copy; {new Date().getFullYear()} MOTORS Inc. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
