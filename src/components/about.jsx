import React, { useState } from 'react';
import { FaRobot, FaRocketchat, FaChartLine, FaHeadset, FaBullseye, FaEye, FaCloud, FaMoon, FaGlobe, FaSun } from 'react-icons/fa';
import './about.css'
import './dark.css'
function About() {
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
      
        <div className="about-section" id="aboutUs">
          <h2 className="about-heading">{language === 'en' ? 'About Us' : 'معلومات عنا'}</h2>
          <h3 className="about-subheading">
            {language === 'en' ? 'It starts with ' : 'يبدأ بـ '} <span className="highlighted-text">{language === 'en' ? '(No) Idea.' : '(لا) فكرة.'}</span>
          </h3>
          <p className="about-description">
            {language === 'en' ? 'Whether you have money and no idea, or an idea and no money — Dome is the solution.' : 'سواء كان لديك المال ولا فكرة، أو فكرة ولا مال — Dome هو الحل.'}
          </p>
          <p className="about-description">
            {language === 'en' ? 'Dome is a Qatar-based AI and software ecosystem built to give ideas weight. We believe innovation should be accessible — not limited by capital, connections, or circumstance. Dome provides the tools, structure, and intelligence to turn ambition into action.' : 'Dome هو نظام بيئي مدعوم بالذكاء الاصطناعي والبرمجيات ومقره قطر، يهدف إلى إعطاء الأفكار قيمة. نعتقد أن الابتكار يجب أن يكون متاحًا — لا محدودًا بالمال أو العلاقات أو الظروف. يقدم Dome الأدوات والبنية التحتية والذكاء لتحويل الطموحات إلى عمل.'}
          </p>
          <p className="about-description">
            {language === 'en' ? 'From concept to creation, Dome helps entrepreneurs, creators, and businesses launch startups, build digital products, and create new income streams — all within one connected ecosystem.' : 'من الفكرة إلى الإبداع، يساعد Dome رواد الأعمال والمبدعين والشركات على إطلاق الشركات الناشئة وبناء المنتجات الرقمية وخلق تدفقات دخل جديدة — جميعها ضمن نظام بيئي متصل واحد.'}
          </p>
        </div>

        <div className="mission-vision-section">
          <div className="mission-card">
            <div className="icon-container">
              <FaBullseye className="icon" />
            </div>
            <h3 className="card-heading">{language === 'en' ? 'Mission' : 'المهمة'}</h3>
            <p className="card-description">
              {language === 'en' ? 'To empower people to build with purpose, by bridging the gap between vision and execution.' : 'تمكين الناس من البناء بهدف، من خلال سد الفجوة بين الرؤية والتنفيذ.'}
            </p>
            <p className="blur">
              {language === 'en' ? 'Through AI, data, and design, Dome transforms uncertainty into direction — helping anyone, anywhere, go from ' : 'من خلال الذكاء الاصطناعي والبيانات والتصميم، يحول Dome الغموض إلى اتجاه — مساعدًا أي شخص في أي مكان للانتقال من '}
              <span className="highlighted-text">{language === 'en' ? 'no idea' : 'لا فكرة'}</span> {language === 'en' ? 'to a launched idea.' : 'إلى فكرة تم إطلاقها.'}
            </p>
          </div>
          <div className="vision-card">
            <div className="icon-container">
              <FaEye className="icon" />
            </div>
            <h3 className="card-heading">{language === 'en' ? 'Vision' : 'الرؤية'}</h3>
            <p className="card-description">
              {language === 'en' ? 'To build the world\'s most dynamic AI ecosystem for creators and entrepreneurs — starting from Qatar, reaching the world.' : 'بناء أقوى نظام بيئي مدعوم بالذكاء الاصطناعي للمبدعين ورواد الأعمال — بدءًا من قطر، وصولاً إلى العالم.'}
            </p>
            <p className="blur">
              {language === 'en' ? 'Because every idea, or lack of one, deserves a place to begin.' : 'لأن كل فكرة، أو نقص فيها، تستحق مكانًا لتبدأ منه.'}
            </p>
          </div>
        </div>

        <div className="income-stream-section">
          <h1 className="main-heading heading">{language === 'en' ? 'Ready to build your next income stream?' : 'هل أنت مستعد لبناء مصدر الدخل التالي؟'}</h1>
          <p className="subheading">{language === 'en' ? 'Join thousands of entrepreneurs using DOME to launch and scale their digital businesses' : 'انضم إلى الآلاف من رواد الأعمال الذين يستخدمون DOME لإطلاق وتوسيع أعمالهم الرقمية'}</p>
          <button className="cta-button">{language === 'en' ? 'Get Started Now →' : 'ابدأ الآن →'}</button>
        </div>

    </div>
  )
}

export default About
