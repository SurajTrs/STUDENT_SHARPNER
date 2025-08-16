import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

const Dashboard = () => {
  const navigate = useNavigate();

  const handleViewCourses = () => {
    navigate('/courses'); // Courses page pe le jayega (future me bna sakte ho)
  };

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Welcome to Student Sharpner! 🎓</h1>
      <p className="dashboard-subtext">
        Your learning journey begins here. Explore courses and start your preparation today!
      </p>

      <div className="dashboard-cards">
        <div className="course-card">
          <h2>JEE Preparation</h2>
          <p>Live classes, Doubt sessions, Study Material, Tests & more</p>
          <button className="view-btn" onClick={handleViewCourses}>View Courses</button>
        </div>

        <div className="course-card">
          <h2>NEET Preparation</h2>
          <p>Expert faculty, Test series, Doubt clearing & Personalized mentorship</p>
          <button className="view-btn" onClick={handleViewCourses}>View Courses</button>
        </div>

        <div className="course-card">
          <h2>Foundation (Class 9 & 10)</h2>
          <p>Strengthen your basics with our Foundation Courses</p>
          <button className="view-btn" onClick={handleViewCourses}>View Courses</button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
