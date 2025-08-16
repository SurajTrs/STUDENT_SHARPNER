import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';
import hero from '../assets/hero.jpg';

const LoginPage = () => {
  const [mobile, setMobile] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const navigate = useNavigate();

  const handleOTPRequest = async () => {
    if (/^\d{10}$/.test(mobile.trim())) {
      const fullPhone = countryCode + mobile.trim();
  
      try {
        const response = await fetch('http://localhost:5001/api/auth/request-otp', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ phone: fullPhone }),
        });
  
        const data = await response.json();
  
        if (data.success) {
          navigate('/otp-verification', { state: { phone: fullPhone } });
        } else {
          alert(data.message || 'Failed to send OTP');
        }
      } catch (error) {
        console.error('OTP Request Error:', error);
        alert('Something went wrong. Please try again.');
      }
    } else {
      alert('Please enter a valid 10-digit mobile number.');
    }
  };

  return (
    <div className="login-container">
      <div className="login-left">
        <img src={hero} alt="Student Sharpner Logo" className="logo" />
        <h1>Welcome to <span className="highlight">Student Sharpner</span>!</h1>
        <p className="subtext">Your trusted platform for online learning</p>
        <div className="features-grid">
          <div className="feature-box"><strong>100+</strong><br />Offline Centres</div>
          <div className="feature-box"><strong>Daily Live</strong><br />Interactive Classes</div>
          <div className="feature-box"><strong>15 Million+</strong><br />Happy Students</div>
          <div className="feature-box"><strong>24x7</strong><br />Doubt Solving</div>
        </div>
      </div>

      <div className="login-right">
        <div className="form-box">
          <h2 className="form-heading">Login / Register</h2>
          <p className="form-subtext">Enter your mobile number to continue</p>
          <div className="input-row">
            <select
              className="country-code"
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value)}
            >
              <option value="+91">IN +91</option>
              <option value="+1">US +1</option>
              <option value="+44">UK +44</option>
            </select>
            <input
              type="tel"
              maxLength="10"
              className="mobile-input"
              placeholder="e.g. 9876543210"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
            />
          </div>

          <button className="otp-button" onClick={handleOTPRequest}>
            Request OTP
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
