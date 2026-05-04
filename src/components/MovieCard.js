import React from "react";

function MovieCard({ movie }) {
  return (
    <div
      style={{
        width: "260px",
        borderRadius: "12px",
        overflow: "hidden",
        background: "rgba(255,255,255,0.1)",
        backdropFilter: "blur(8px)",
        boxShadow: "0 6px 20px rgba(0,0,0,0.3)",
        transition: "0.3s",
        cursor: "pointer"
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.transform = "scale(1.05)")
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.transform = "scale(1)")
      }
    >
      <img
        src={movie.posterURL}
        alt={movie.title}
        style={{
          width: "100%",
          height: "320px",
          objectFit: "cover"
        }}
      />

      <div style={{ padding: "12px", color: "white" }}>
        <h3>{movie.title}</h3>
        <p style={{ fontSize: "13px" }}>{movie.description}</p>
        <p>⭐ {movie.rating}</p>
      </div>
    </div>
  );
}

export default MovieCard;