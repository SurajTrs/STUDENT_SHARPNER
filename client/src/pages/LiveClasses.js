import React, { useEffect, useState } from 'react';
import axios from 'axios';

const LiveClasses = () => {
  const [liveClasses, setLiveClasses] = useState([]);
  const studentClass = '12'; // Example: You can make this dynamic

  useEffect(() => {
    axios.get('http://localhost:5000/api/live-classes')
      .then((res) => {
        const filtered = res.data.filter(item => item.class === studentClass && item.time === 'Ongoing');
        setLiveClasses(filtered);
      })
      .catch((err) => console.error("Error fetching live classes:", err));
  }, []);

  return (
    <div style={{ padding: '8rem 5rem' }}>
      <h1>Live Classes for Class {studentClass}</h1>
      {liveClasses.length > 0 ? (
        liveClasses.map(cls => (
          <div key={cls.id} style={{ marginBottom: '1.5rem', border: '1px solid #ccc', padding: '1rem', borderRadius: '8px' }}>
            <h2>{cls.subject}</h2>
            <p><strong>Teacher:</strong> {cls.teacher}</p>
            <a href={cls.link} target="_blank" rel="noreferrer">Join Now</a>
          </div>
        ))
      ) : (
        <p>No ongoing live classes right now.</p>
      )}
    </div>
  );
};

export default LiveClasses;
