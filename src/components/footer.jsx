import React, { useState } from 'react';
import './footer.css'
import './dark.css'
function Footer() {
          const [darkMode, setDarkMode] = useState(false); 
              const [dropdownVisible, setDropdownVisible] = useState(false);
              const [language, setLanguage] = useState('en'); 
              const toggleDarkMode = () => {
                setDarkMode(prevMode => !prevMode);
              };
            
              const handleMouseEnter = () => setDropdownVisible(true);
              const handleMouseLeave = () => setDropdownVisible(false);
  return (
    <div>
              <div className="footer">
          <div className="footer-content">
            <div className="footer-left" >
              <img 
                alt="DOME Logo" 
                loading="lazy" 
                decoding="async" 
                className="footer-logo" 
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DOME_TRANSPARENT%20LOGO_2%20copy%202-EU5RvRk0AFRvEp0iNgoH9y9iWUiChY.png"
              />
              <p className="footer-tagline">{language === 'en' ? 'Building the future of entrepreneurship with AI' : 'بناء مستقبل ريادة الأعمال باستخدام الذكاء الاصطناعي'}</p>
            </div>
            <div className="footer-links">
              <div className="footer-column">
                <h3>{language === 'en' ? 'Products' : 'المنتجات'}</h3>
                <ul>
                  <li>keyTABs</li>
                  <li>Author's Bookshelf</li>
                  <li>StartupScore</li>
                </ul>
              </div>
              <div className="footer-column">
                <h3>{language === 'en' ? 'Services' : 'الخدمات'}</h3>
                <ul>
                  <li>SwiftSTART</li>
                  <li>Consulting</li>
                  <li>Support</li>
                </ul>
              </div>
              <div className="footer-column">
                <h3>{language === 'en' ? 'Company' : 'الشركة'}</h3>
                <ul>
                  <li>{language === 'en' ? 'About' : 'معلومات عنا'}</li>
                  <li>{language === 'en' ? 'Blog' : 'مدونة'}</li>
                  <li>{language === 'en' ? 'Contact' : 'اتصل بنا'}</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2025 DOME. {language === 'en' ? 'All rights reserved.' : 'جميع الحقوق محفوظة.'}</p>
          </div>
        </div>
    </div>
  )
}

export default Footer
