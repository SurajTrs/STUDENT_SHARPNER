import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import '../App.css';

const ProfilePage = () => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({});
  const [avatar, setAvatar] = useState('');
  const fileInputRef = useRef();

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        address: user.address || 'NA',
        school: user.school || 'NA',
        studentClass: user.studentClass || 'NA',
        stream: user.stream || 'NA',
        exams: user.exams || 'NA',
      });
      setAvatar(user.avatar || user.name?.charAt(0).toUpperCase());
    }
  }, [user]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const previewUrl = URL.createObjectURL(file);  // Create blob URL for the selected image
      setAvatar(previewUrl); // Update avatar state with the blob URL
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current.click();
  };

  return (
    <div className="pw-profile-container">
      <div className="profile-card">
        <div className="avatar-section">
          <div className="avatar-circle">
            {/* Check if the avatar is a blob URL or a string */}
            {avatar && avatar.startsWith('blob:') ? (
              <img src={avatar} alt="Avatar" className="avatar-image" />
            ) : (
              <span className="avatar-letter">{avatar}</span>  // Show first letter if no image
            )}
          </div>
          <button className="upload-btn" onClick={handleUploadClick}>
            <img src="/camera-icon.png" alt="Upload" />
          </button>
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />
          <div className="user-name">{formData.name || 'NA'}</div>
        </div>

        <div className="level-up-card">
          <h3>Level Up Overview</h3>
          <div className="level-stats">
            <div className="stat-box">
              <p>Total XP</p>
              <span>0</span>
            </div>
            <div className="stat-box">
              <p>Highest Level</p>
              <span>NA</span>
            </div>
          </div>
        </div>

        <div className="profile-details-section">
          <h3>Profile Detail</h3>
          <div className="details-grid">
            <div><strong>Name:</strong> {formData.name}</div>
            <div><strong>Email:</strong> {formData.email}</div>
            <div><strong>Address:</strong> {formData.address}</div>
            <div><strong>Class:</strong> {formData.studentClass}</div>
            <div><strong>Stream:</strong> {formData.stream}</div>
            <div><strong>Exams:</strong> {formData.exams}</div>
          </div>
        </div>

        <div className="performance-section">
          <h3>Performance as Doubt Solver</h3>
          <div className="performance-cards">
            <div className="performance-box">
              <p>Total Doubts Solved</p>
              <span>0</span>
            </div>
            <div className="performance-box">
              <p>Satisfactory Rate</p>
              <span>0%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
