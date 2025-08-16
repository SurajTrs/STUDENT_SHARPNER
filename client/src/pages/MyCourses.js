import React, { useState, useEffect } from 'react';
import MyCourses from './MyCourses'; // Importing the MyCourses component

const MyCoursesPage = () => {
  const [purchasedCourses, setPurchasedCourses] = useState([]); // State to store courses
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState(null); // Error state to catch any issues

  // useEffect to fetch data when the component mounts
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await fetch('http://localhost:5001/api/courses'); // Corrected port
        if (!response.ok) {
          throw new Error('Failed to fetch courses');
        }
        const data = await response.json();
        setPurchasedCourses(data); // Set the fetched courses
      } catch (error) {
        setError(error.message); // Set error if the API call fails
      } finally {
        setLoading(false); // Set loading to false once the API call is done
      }
    };

    fetchCourses(); // Call the function to fetch courses
  }, []); // Empty array means this will run once when the component mounts

  // Show loading or error message if data is still being fetched
  if (loading) return <p>Loading courses...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="my-courses-page">
      <h1>My Purchased Courses</h1>
      {purchasedCourses.length === 0 ? (
        <p>No courses purchased yet!</p> // Show message if no courses found
      ) : (
        <MyCourses purchasedCourses={purchasedCourses} /> // Pass courses to MyCourses
      )}
    </div>
  );
};

export default MyCoursesPage;
