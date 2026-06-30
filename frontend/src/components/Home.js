import React from 'react';

const Home = () => {
  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Welcome to NGO Volunteering Platform</h1>
      <p>Connect with meaningful volunteering opportunities and make a difference in your community.</p>
      <div style={{ margin: '20px 0' }}>
        <h3>Features:</h3>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li>🔍 Explore volunteer tasks</li>
          <li>✋ Apply to opportunities</li>
          <li>🏆 Earn badges for contributions</li>
          <li>📊 Track your impact</li>
        </ul>
      </div>
    </div>
  );
};

export default Home;