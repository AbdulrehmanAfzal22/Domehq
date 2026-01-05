
import React, { useState } from 'react';
import './software.css'
import './dark.css'

function Software() {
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
           <div className={darkMode ? 'dark' : ''} dir={language === 'ar' ? 'rtl' : 'ltr'}> 
              <div className="software-section" >
          <h2>{language === 'en' ? 'Software Already Built' : 'البرمجيات المبنية مسبقاً'}</h2>
          <p>{language === 'en' ? 'Production-ready tools to accelerate your entrepreneurial journey' : 'أدوات جاهزة للإنتاج لتسريع رحلتك الريادية'}</p>
          <div className="card-container">
            <div className="card">
              <h3>keyTABs</h3>
              <p>{language === 'en' ? 'Organize and manage your browser tabs with AI-powered intelligence' : 'تنظيم وإدارة علامات التبويب في المتصفح باستخدام الذكاء الاصطناعي'}</p>
              <button>{language === 'en' ? 'Learn More →' : 'اعرف المزيد →'}</button>
              <span className="status">{language === 'en' ? 'Active' : 'نشط'}</span>
            </div>
            <div className="card">
              <h3>Author's Bookshelf</h3>
              <p>{language === 'en' ? 'Curate and showcase your literary collection with style' : 'تنظيم وعرض مجموعتك الأدبية بأناقة'}</p>
              <button>{language === 'en' ? 'Learn More →' : 'اعرف المزيد →'}</button>
              <span className="status">{language === 'en' ? 'Active' : 'نشط'}</span>
            </div>
            <div className="card">
              <h3>AlkeyTAB</h3>
              <p>{language === 'en' ? 'Advanced keyboard shortcuts and productivity enhancement tool' : 'أداة اختصارات لوحة المفاتيح المتقدمة وتحسين الإنتاجية'}</p>
              <button>{language === 'en' ? 'Learn More →' : 'اعرف المزيد →'}</button>
              <span className="status">{language === 'en' ? 'Active' : 'نشط'}</span>
            </div>
               <div className="card">
              <h3>AlkeyTAB</h3>
              <p>{language === 'en' ? 'Advanced keyboard shortcuts and productivity enhancement tool' : 'أداة اختصارات لوحة المفاتيح المتقدمة وتحسين الإنتاجية'}</p>
              <button>{language === 'en' ? 'Learn More →' : 'اعرف المزيد →'}</button>
              <span className="status">{language === 'en' ? 'Active' : 'نشط'}</span>
            </div>
               <div className="card">
              <h3>AlkeyTAB</h3>
              <p>{language === 'en' ? 'Advanced keyboard shortcuts and productivity enhancement tool' : 'أداة اختصارات لوحة المفاتيح المتقدمة وتحسين الإنتاجية'}</p>
              <button>{language === 'en' ? 'Learn More →' : 'اعرف المزيد →'}</button>
              <span className="status">{language === 'en' ? 'Active' : 'نشط'}</span>
            </div>
          </div>
        </div> 
        </div>
    </div>
  )
}

export default Software
