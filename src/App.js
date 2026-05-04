import React, { useState } from "react";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";

import inception from "./assets/inception.jpg";
import breakingbad from "./assets/breakingbad.jpeg";
import interstellar from "./assets/interstellar.jpg";

function App() {
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description: "A mind-bending movie",
      posterURL: inception,
      rating: 5
    },
    {
      title: "Breaking Bad",
      description: "Legendary TV show",
      posterURL: breakingbad,
      rating: 5
    },
    {
      title: "Interstellar",
      description: "Space and time adventure",
      posterURL: interstellar,
      rating: 4
    }
  ]);

  const [titleFilter, setTitleFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState(0);

  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: ""
  });

  const handleAdd = () => {
    if (!newMovie.title) return;
    setMovies([...movies, newMovie]);
  };

  const filteredMovies = movies.filter(
    (m) =>
      m.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
      m.rating >= ratingFilter
  );

  // reusable section style
  const sectionStyle = {
    background: "rgba(255,255,255,0.08)",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "20px",
    backdropFilter: "blur(6px)"
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
        padding: "30px",
        color: "white"
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
        🎬 Movie App
      </h1>

      {/* FILTER SECTION */}
      <div style={sectionStyle}>
        <h3>🔍 Filter Movies</h3>
        <Filter setTitle={setTitleFilter} setRating={setRatingFilter} />
      </div>

      {/* ADD MOVIE SECTION */}
      <div style={sectionStyle}>
        <h3>➕ Add New Movie</h3>

        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <input
            placeholder="Title"
            onChange={(e) =>
              setNewMovie({ ...newMovie, title: e.target.value })
            }
          />
          <input
            placeholder="Description"
            onChange={(e) =>
              setNewMovie({ ...newMovie, description: e.target.value })
            }
          />
          <input
            placeholder="Image URL"
            onChange={(e) =>
              setNewMovie({ ...newMovie, posterURL: e.target.value })
            }
          />
          <input
            type="number"
            placeholder="Rating"
            onChange={(e) =>
              setNewMovie({ ...newMovie, rating: Number(e.target.value) })
            }
          />

          <button onClick={handleAdd}>Add</button>
        </div>
      </div>

      {/* MOVIE LIST SECTION */}
      <div style={sectionStyle}>
        <h3>🎞 Movies List</h3>
        <MovieList movies={filteredMovies} />
      </div>
    </div>
  );
}

export default App;