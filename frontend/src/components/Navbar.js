import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav style={{ backgroundColor: '#333', padding: '1rem' }}>
      <div style={{ display: 'flex', gap: '20px' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
        <Link to="/tasks" style={{ color: 'white', textDecoration: 'none' }}>Tasks</Link>
        <Link to="/post" style={{ color: 'white', textDecoration: 'none' }}>Post Task</Link>
        <Link to="/badges" style={{ color: 'white', textDecoration: 'none' }}>Badges</Link>
      </div>
    </nav>
  );
};

export default Navbar;