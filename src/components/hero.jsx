import React, { useState } from 'react';
import { Link } from 'react-scroll'; // Import react-scroll
import './screen.css'; 
import './dark.css'
import { FaRobot, FaRocketchat, FaChartLine, FaHeadset, FaBullseye, FaEye, FaCloud, FaMoon, FaGlobe, FaSun } from 'react-icons/fa';

function HeroSection() {
  const [darkMode, setDarkMode] = useState(false); 
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [language, setLanguage] = useState('en'); 
  const toggleDarkMode = () => {
    setDarkMode(prevMode => !prevMode);
  };

  const handleMouseEnter = () => setDropdownVisible(true);
  const handleMouseLeave = () => setDropdownVisible(false);

  return (
    <div className={darkMode ? 'dark' : ''} dir={language === 'ar' ? 'rtl' : 'ltr'}> 
    

      <div className="full">
        <div className="hero-section" >
          <div className="content">
            <img 
              alt="DOME Logo" 
              loading="lazy" 
              decoding="async" 
              className="main-pic" 
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DOME_TRANSPARENT%20LOGO_2%20copy%202-EU5RvRk0AFRvEp0iNgoH9y9iWUiChY.png"
            />
            <h1 className="main-heading">
              <div className="btn">
                <button className="ai-button">
                  <FaRobot className="ai-icon" />
                  <span>{language === 'en' ? 'AI-Powered Entrepreneurship' : 'الريادة المدعومة بالذكاء الاصطناعي'}</span>
                </button>
              </div>
              {language === 'en' ? 'It starts with ' : 'يبدأ بـ '} <span className="highlighted-text">{language === 'en' ? '(No) Idea.' : '(لا) فكرة.'}</span>
            </h1>
            <h2 className="sub-heading">{language === 'en' ? 'We make sure it doesn\'t end there.' : 'نحن نتأكد من أنه لا ينتهي هناك.'}</h2>
            <p className="description">{language === 'en' ? 'AI tools to launch, grow, and scale your vision.' : 'أدوات الذكاء الاصطناعي لإطلاق وتطوير وتوسيع رؤيتك.'}</p>
            <div className="cta-buttons">
              <button className="cta-btn">{language === 'en' ? 'Start now with SwiftStart' : 'ابدأ الآن مع SwiftStart'}</button>
              <button className="cta-btn1">{language === 'en' ? 'Contact Us' : 'اتصل بنا'}</button>
            </div>
          </div>
        </div>

        <div className="stats-container" id="products">
          <div className="stats-card">
            <div className="icon-container">
              <FaRocketchat style={{ color: 'red' }} />
            </div>
            <div className="text-container">
              <h3 className="stats-heading">10+</h3>
              <p className="stats-subheading">{language === 'en' ? 'Software Products' : 'منتجات البرمجيات'}</p>
            </div>
          </div>
          <div className="stats-card">
            <div className="icon-container">
              <FaChartLine style={{ color: 'red' }} />
            </div>
            <div className="text-container">
              <h3 className="stats-heading">100%</h3>
              <p className="stats-subheading">{language === 'en' ? 'AI-Powered' : 'مدعوم بالذكاء الاصطناعي'}</p>
            </div>
          </div>
          <div className="stats-card">
            <div className="icon-container">
              <FaHeadset style={{ color: 'red' }} />
            </div>
            <div className="text-container">
              <h3 className="stats-heading">24/7</h3>
              <p className="stats-subheading">{language === 'en' ? 'Support' : 'الدعم'}</p>
            </div>
          </div>
        </div>



        



      </div>
    </div>
  );
}

export default HeroSection;

