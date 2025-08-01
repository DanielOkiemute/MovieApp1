// Placeholder Home.js

// src/pages/Home.js
import React, { useEffect, useState } from 'react';
import MovieCard from '../components/MovieCard';
import MovieFilter from '../components/MovieFilter';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [filters, setFilters] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/discover/movie?api_key=8924ed3649b445c1b6314544957adf0a`)
      .then(res => res.json())
      .then(data => setMovies(data.results));
  }, []);

  const goToDetails = (id) => {
    navigate(`/movie/${id}`);
  };

  return (
    <div>
      <MovieFilter filters={filters} setFilters={setFilters} />
      <div className="movie-grid">
        {movies?.map((movie) => (
          <MovieCard key={movie.id} movie={movie} onClick={goToDetails} />
        ))}
      </div>
    </div>
  );
};

export default Home;