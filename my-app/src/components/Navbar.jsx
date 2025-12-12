import React, { useState, useEffect } from "react";
import { Link } from "react-scroll";
import './Navbar.css';

const Navbar = () => {
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState('EN');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const languages = [
    { code: 'EN', name: 'English' },
    { code: 'ES', name: 'Español' },
    { code: 'FR', name: 'Français' },
    { code: 'DE', name: 'Deutsch' },
    { code: 'HI', name: 'हिंदी' }
  ];

  const handleLangSelect = (lang) => {
    setSelectedLang(lang.code);
    setIsLangDropdownOpen(false);
  };

  return (
    <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-left animate-fade-in-left">
        <i className="fa-solid fa-code navbar-logo hover-rotate"></i>
        <span className="navbar-name">Karan</span>
      </div>
      <ul className="navbar-links animate-fade-in-down">
        <li><Link to="home" smooth={true} duration={500} className="nav-link hover-glow">#home</Link></li>
        <li><Link to="projects" smooth={true} duration={500} className="nav-link hover-glow">#work</Link></li>
        <li><Link to="aboutme" smooth={true} duration={500} className="nav-link hover-glow">#about-me</Link></li>
        <li><Link to="contacts" smooth={true} duration={500} className="nav-link hover-glow">#contacts</Link></li>
      </ul>
      <div className="navbar-lang-container">
        <div 
          className="navbar-lang" 
          onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
        >
          {selectedLang} <i className={`fa-solid fa-caret-${isLangDropdownOpen ? 'up' : 'down'}`}></i>
        </div>
        {isLangDropdownOpen && (
          <div className="lang-dropdown">
            {languages.map((lang) => (
              <div 
                key={lang.code}
                className={`lang-option ${selectedLang === lang.code ? 'active' : ''}`}
                onClick={() => handleLangSelect(lang)}
              >
                {lang.code} - {lang.name}
              </div>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
