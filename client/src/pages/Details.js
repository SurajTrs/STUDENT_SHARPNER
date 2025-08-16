import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../App.css';

const DetailsPage = () => {
  const navigate = useNavigate();
  const { user, isNewUser, setIsNewUser, login } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    school: '',
    studentClass: '',
  });

  // Load existing data if any (in case user refreshes or partial data saved)
  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        address: user.address || '',
        school: user.school || '',
        studentClass: user.studentClass || '',
      });
    }
  }, [user]);

  // Redirect if user is not new (should not access details page)
  useEffect(() => {
    if (!isNewUser) {
      navigate('/dashboard');
    }
  }, [isNewUser, navigate]);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:5001/api/user-details/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          // Authorization: `Bearer ${token}`, // Add token if needed
        },
        body: JSON.stringify({ ...formData, phone: user.phone }),
      });

      const data = await response.json();

      if (response.ok) {
        // Update context with new profile data
        const updatedUser = { ...user, ...formData };
        login(updatedUser, false); // user is no longer new
        setIsNewUser(false);
        alert('Profile submitted successfully!');
        navigate('/dashboard');
      } else {
        alert('Failed to submit profile: ' + (data.message || 'Unknown error'));
      }
    } catch (err) {
      console.error('Error submitting form:', err);
      alert('Something went wrong.');
    }
  };

  return (
    <div className="details-container">
      <h1 className="details-title">Complete Your Profile</h1>
      <form className="details-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="form-input"
        />
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
          className="form-input"
        />
        <input
          type="text"
          name="address"
          placeholder="Address"
          value={formData.address}
          onChange={handleChange}
          required
          className="form-input"
        />
        <input
          type="text"
          name="school"
          placeholder="School Name"
          value={formData.school}
          onChange={handleChange}
          required
          className="form-input"
        />
        <select
          name="studentClass"
          value={formData.studentClass}
          onChange={handleChange}
          required
          className="form-select"
        >
          <option value="">Select Class</option>
          <option value="Class 9">Class 9</option>
          <option value="Class 10">Class 10</option>
          <option value="Class 11">Class 11</option>
          <option value="Class 12">Class 12</option>
          <option value="Dropper PCM">Dropper PCM</option>
          <option value="Dropper PCB">Dropper PCB</option>
        </select>
        <button type="submit" className="submit-btn">Submit</button>
      </form>
    </div>
  );
};

export default DetailsPage;
