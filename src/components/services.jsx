import React, { useState } from 'react';
import './services.css';
import './dark.css';
import StartJourneyForm from './journey'; // Import the new form component

function Services() {
  const [darkMode, setDarkMode] = useState(false);
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [language, setLanguage] = useState('en');
  const [isFormOpen, setIsFormOpen] = useState(false); // To control modal visibility

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  const handleMouseEnter = () => setDropdownVisible(true);
  const handleMouseLeave = () => setDropdownVisible(false);

  const openForm = () => {
    setIsFormOpen(true);  // Show the modal when button is clicked
  };

  const closeForm = () => {
    setIsFormOpen(false); // Close the modal
  };

  return (
    <>
      <section className="swiftstart-section" id="services">
        <div className="section-header">
          <h2>{language === 'en' ? 'We\'ll Do It For You' : 'سنقوم بذلك من أجلك'}</h2>
          <p>{language === 'en' ? 'From (No) Idea to Launch' : 'من (لا) فكرة إلى إطلاق'}</p>
        </div>
        <div className="swiftstart-card">
          <h3 className="service-title">SwiftSTART</h3>
          <p className="service-description">
            {language === 'en' ? 'Complete startup launch service – we handle everything from ideation to deployment' : 'خدمة إطلاق الشركات الناشئة كاملة – نحن نتولى كل شيء من الفكرة إلى التنفيذ'}
          </p>
          <div className="features-grid">
            <div className="feature-item">
              <span className="red-dot">•</span>
              <div>
                <strong>{language === 'en' ? 'Idea Generation' : 'توليد الأفكار'}</strong>
                <br />
                {language === 'en' ? 'AI-powered brainstorming' : 'العصف الذهني المدعوم بالذكاء الاصطناعي'}
              </div>
            </div>
            <div className="feature-item">
              <span className="red-dot">•</span>
              <div>
                <strong>{language === 'en' ? 'Market Research' : 'بحث السوق'}</strong>
                <br />
                {language === 'en' ? 'Comprehensive analysis' : 'تحليل شامل'}
              </div>
            </div>
            <div className="feature-item">
              <span className="red-dot">•</span>
              <div>
                <strong>{language === 'en' ? 'Product Development' : 'تطوير المنتج'}</strong>
                <br />
                {language === 'en' ? 'Full-stack implementation' : 'تنفيذ كامل'}
              </div>
            </div>
            <div className="feature-item">
              <span className="red-dot">•</span>
              <div>
                <strong>{language === 'en' ? 'Launch Support' : 'دعم الإطلاق'}</strong>
                <br />
                {language === 'en' ? 'Go-to-market strategy' : 'استراتيجية دخول السوق'}
              </div>
            </div>
          </div>
          <button className="cta-button" onClick={openForm}>
            {language === 'en' ? 'Start Your Journey' : 'ابدأ رحلتك'} <span className="arrow">→</span>
          </button>
        </div>
      </section>

      {isFormOpen && <StartJourneyForm onClose={closeForm} />}  {/* Render form if open */}
    </>
  );
}

export default Services;
