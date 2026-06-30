import React, { useState } from 'react';
import { postTask } from '../api';

const ApplicationForm = () => {
  const [formData, setFormData] = useState({
    postedBy: '',
    title: '',
    description: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log('Posting task:', formData);
      await postTask(formData);
      alert('Task posted successfully!');
      setFormData({ postedBy: '', title: '', description: '' });
    } catch (error) {
      console.error('Error posting task:', error);
      alert('Failed to post task: ' + (error.response?.data?.error || error.message));
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Post New Volunteer Task</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <label>NGO Admin Name:</label>
          <input
            type="text"
            name="postedBy"
            value={formData.postedBy}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px', margin: '5px 0' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Task Title:</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px', margin: '5px 0' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Task Description:</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px', margin: '5px 0', height: '100px' }}
          />
        </div>
        <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none' }}>
          Post Task
        </button>
      </form>
    </div>
  );
};

export default ApplicationForm;