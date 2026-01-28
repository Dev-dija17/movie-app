// App.js
import React, { useState } from "react";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";

function App() {
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description: "A thief steals corporate secrets through dream-sharing technology.",
      posterURL: "https://image.tmdb.org/t/p/w500/qmDpIHrmpJINaRKAfWQfftjCdyi.jpg",
      rating: 5,
    },
    {
      title: "Avengers",
      description: "Earth's mightiest heroes must come together to stop Thanos.",
      posterURL: "https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg",
      rating: 4,
    },
  ]);

  const [filteredMovies, setFilteredMovies] = useState(movies);

  const handleFilter = ({ title, rate }) => {
    const filtered = movies.filter(
      (m) =>
        m.title.toLowerCase().includes(title.toLowerCase()) && m.rating >= rate
    );
    setFilteredMovies(filtered);
  };

  const addMovie = () => {
    const newMovie = {
      title: prompt("Movie title:"),
      description: prompt("Movie description:"),
      posterURL: prompt("Poster URL:"),
      rating: Number(prompt("Rating (0-5):")),
    };
    const updatedMovies = [...movies, newMovie];
    setMovies(updatedMovies);
    setFilteredMovies(updatedMovies);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>My Movie App 🎬</h1>
      <button onClick={addMovie}>Add Movie</button>
      <Filter onFilter={handleFilter} />
      <MovieList movies={filteredMovies} />
    </div>
  );
}

export default App;
