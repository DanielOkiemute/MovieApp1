// Placeholder Profile.js

// src/pages/Profile.js
import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Profile = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="profile">
      <h1>Welcome, {user?.email}</h1>
      <p>Your saved movies will appear here.</p>
    </div>
  );
};

export default Profile;