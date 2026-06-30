import React, { useState, useEffect } from 'react';
import { fetchTasks, applyToTask } from '../api';

const TaskBoard = () => {
  const [tasks, setTasks] = useState([]);

  const loadTasks = async () => {
    try {
      const data = await fetchTasks();
      setTasks(data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  const handleApply = async (taskId) => {
    const username = prompt('Enter your name:');
    if (!username) return;

    try {
      await applyToTask(taskId, username);
      loadTasks();
      alert('Successfully applied to task!');
    } catch (error) {
      console.error('Error applying to task:', error);
      alert('Failed to apply to task');
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h1>Available Volunteer Tasks</h1>
      <div>
        {tasks.map(task => (
          <div key={task.id} style={{ border: '1px solid #ccc', margin: '10px', padding: '15px' }}>
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <p><strong>Posted by:</strong> {task.postedBy}</p>
            <p><strong>Status:</strong> {task.status}</p>
            {task.assignedTo && <p><strong>Assigned to:</strong> {task.assignedTo}</p>}
            {task.status === 'Open' && (
              <button onClick={() => handleApply(task.id)}>Apply</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskBoard;