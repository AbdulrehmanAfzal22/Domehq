import React, { useState } from 'react';
import './coming.css'
import './dark.css'
function Comingsoon() {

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
      <div className="next-gen-section" id="comingSoon">
          <button className="coming-soon">{language === 'en' ? 'Coming Soon' : 'قريباً'}</button>
          <h2>{language === 'en' ? 'Next Generation Tools' : 'أدوات الجيل القادم'}</h2>
          <p>{language === 'en' ? 'Innovative solutions launching soon' : 'حلول مبتكرة ستطلق قريباً'}</p>
          <div className="tool-card">
            <h3>NicheIT</h3>
            <p>{language === 'en' ? 'Discover profitable niches with AI-powered market analysis and trend prediction' : 'اكتشف المجالات المربحة باستخدام التحليل المدعوم بالذكاء الاصطناعي والتنبؤ بالاتجاهات'}</p>
            <button className="notify-button">{language === 'en' ? 'Notify Me' : 'أعلمني'}</button>
            <span className="status">{language === 'en' ? 'Soon' : 'قريباً'}</span>
          </div>
        </div>

    </div>
  )
}

export default Comingsoon
