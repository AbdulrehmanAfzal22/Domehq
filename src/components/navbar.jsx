import React, { useState, useEffect } from "react";
import "./navbar.css";
import { Link } from "react-router-dom";
import { FaMoon, FaGlobe, FaSun } from "react-icons/fa";
import "./dark.css";

function Navbar() {
  const [darkMode, setDarkMode] = useState(false);
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [language, setLanguage] = useState("en");

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  // Apply dark mode to body
  useEffect(() => {
    document.body.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="logo">
          <img
            alt="DOME Logo"
            className="logo"
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DOME_TRANSPARENT%20LOGO_2%20copy%202-EU5RvRk0AFRvEp0iNgoH9y9iWUiChY.png"
          />
          <span className="bold">DOME</span>
        </div>

        <ul className="nav-links">
          <li>
            <Link to="/products">
              {language === "en" ? "Products" : "المنتجات"}
            </Link>
          </li>

          <li>
            <Link to="/coming-soon">
              {language === "en" ? "Coming Soon" : "قريباً"}
            </Link>
          </li>

          <li>
            <Link to="/services">
              {language === "en" ? "Services" : "الخدمات"}
            </Link>
          </li>

          <li>
            <Link to="/about">
              {language === "en" ? "About Us" : "معلومات عنا"}
            </Link>
          </li>
        </ul>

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

          &nbsp;&nbsp;

          {darkMode ? (
            <FaSun onClick={toggleDarkMode} className="theme-icon theme" />
          ) : (
            <FaMoon onClick={toggleDarkMode} className="theme-icon theme" />
          )}

          &nbsp;&nbsp;
          <button className="get-started-btn">
            {language === "en" ? "Get Started" : "ابدأ الآن"}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
