import React, { useState } from 'react';
import { fetchContributions } from '../api';

const BadgeDashboard = () => {
  const [username, setUsername] = useState('');
  const [contributions, setContributions] = useState([]);

  const loadContributions = async () => {
    if (!username) return;
    try {
      const data = await fetchContributions(username);
      setContributions(data);
    } catch (error) {
      alert('Failed to load contributions');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Volunteer Badges Dashboard</h2>
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ padding: '8px', marginRight: '10px' }}
        />
        <button onClick={loadContributions} style={{ padding: '8px 16px' }}>
          Load
        </button>
      </div>
      <div>
        <h3>Completed Tasks:</h3>
        {contributions.map(task => (
          <div key={task.id} style={{ margin: '10px 0', padding: '10px', border: '1px solid #ddd' }}>
            <p>✓ {task.title} - {task.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BadgeDashboard;