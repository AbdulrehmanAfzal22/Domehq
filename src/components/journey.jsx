import React, { useState } from 'react';
import './journey.css';  

function Journey({ onClose }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [businessType, setBusinessType] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here, you can sen
    alert(`Form submitted! \nName: ${fullName} \nEmail: ${email} \nBusiness Type: ${businessType}`);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <div className="modal-header">
          <h2>Start Your Journey</h2>
        </div>
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label htmlFor="fullName">Full Name:</label>
            <input 
              type="text" 
              id="fullName" 
              value={fullName} 
              onChange={(e) => setFullName(e.target.value)} 
              required 
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input 
              type="email" 
              id="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
              className="form-input"
            />
          </div>


                 <div className="form-group">
            <label htmlFor="Phone">Phone:</label>
            <input 
              type="tel" 
              id="Phone" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
              className="form-input"
            />
          </div>



          <div className="form-group">
            <label htmlFor="businessType">Business Type:</label>
            <input 
              type="text" 
              id="businessType" 
              value={businessType} 
              onChange={(e) => setBusinessType(e.target.value)} 
              required 
              className="form-input"
            />
          </div>

          <div className="modal-buttons">
            <button type="submit" className="submit-btn">Submit</button>
            <button type="button" onClick={onClose} className="close-btn">Close</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Journey;
