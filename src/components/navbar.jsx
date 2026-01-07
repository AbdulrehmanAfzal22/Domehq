// Navbar.jsx
import React, { useState, useEffect } from "react";
import "./navbar.css";
import { Link } from "react-scroll";
import { FaMoon, FaGlobe, FaSun, FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [darkMode, setDarkMode] = useState(false);
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [language, setLanguage] = useState("en");
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  const toggleMenu = () => {
    setMenuOpen(prev => !prev);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  useEffect(() => {
    document.body.classList.toggle("dark", darkMode);
  }, [darkMode]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [menuOpen]);

  return (
    <>
      <nav className="navbar">
        <div className="navbar-container">
          <div className="logo">
            <img
              alt="DOME Logo"
              className="logo-img"
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DOME_TRANSPARENT%20LOGO_2%20copy%202-EU5RvRk0AFRvEp0iNgoH9y9iWUiChY.png"
            />
            <span className="bold">DOME</span>
          </div>

          <div className="menu-icon" onClick={toggleMenu}>
            {menuOpen ? <FaTimes /> : <FaBars />}
          </div>

          <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
            <li>
              <Link to="Software" smooth={true} duration={500} onClick={closeMenu}>
                {language === "en" ? "Products" : "الرئيسية"}
              </Link>
            </li>
            <li>
              <Link to="services" smooth={true} duration={500} onClick={closeMenu}>
                {language === "en" ? "Services" : "الخدمات"}
              </Link>
            </li>
            <li>
              <Link to="about" smooth={true} duration={500} onClick={closeMenu}>
                {language === "en" ? "About Us" : "معلومات عنا"}
              </Link>
            </li>
            <li>
              <Link to="comingSoon" smooth={true} duration={500} onClick={closeMenu}>
                {language === "en" ? "Coming Soon" : "قريباً"}
              </Link>
            </li>
          </ul>

          <div className="right-section">
            <div
              className="language-selector"
              onMouseEnter={() => setDropdownVisible(true)}
              onMouseLeave={() => setDropdownVisible(false)}
            >
              <FaGlobe className="theme globe-icon" />
              {dropdownVisible && (
                <div className="dropdown-menu">
                  <button onClick={() => setLanguage("en")}>🇬🇧 English</button>
                  <button onClick={() => setLanguage("ar")}>🇸🇦 العربية</button>
                </div>
              )}

              {darkMode ? (
                <FaSun onClick={toggleDarkMode} className="theme-icon theme" />
              ) : (
                <FaMoon onClick={toggleDarkMode} className="theme-icon theme" />
              )}
            </div>

            <button className="get-started-btn">
              {language === "en" ? "Get Started" : "ابدأ الآن"}
            </button>
          </div>
        </div>

        <div className={`mobile-overlay ${menuOpen ? 'active' : ''}`} onClick={closeMenu}></div>
      </nav>
    </>
  );
}

export default Navbar;