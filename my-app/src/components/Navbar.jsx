import React, { useState, useEffect } from "react";
import { Link } from "react-scroll";
import "./Navbar.css";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? "navbar-scrolled" : ""}`}>
      <div className="navbar-left animate-fade-in-left">
        <i className="fa-solid fa-code navbar-logo hover-rotate"></i>
        <span className="navbar-name">Karan</span>
      </div>

      <ul className="navbar-links animate-fade-in-down">
        <li>
          <Link to="home" smooth={true} duration={500} className="nav-link hover-glow">
            #home
          </Link>
        </li>
        <li>
          <Link to="projects" smooth={true} duration={500} className="nav-link hover-glow">
            #work
          </Link>
        </li>
        <li>
          <Link to="aboutme" smooth={true} duration={500} className="nav-link hover-glow">
            #about-me
          </Link>
        </li>
        <li>
          <Link to="contacts" smooth={true} duration={500} className="nav-link hover-glow">
            #contacts
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;