// Placeholder MovieFilter.js

// src/components/MovieFilter.js
import React from 'react';

const MovieFilter = ({ filters, setFilters }) => {
  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className="filters">
      <select name="genre" onChange={handleChange}>
        <option value="">All Genres</option>
        <option value="28">Action</option>
        <option value="35">Comedy</option>
        <option value="18">Drama</option>
      </select>
      <input name="year" placeholder="Year" onChange={handleChange} />
    </div>
  );
};

export default MovieFilter;