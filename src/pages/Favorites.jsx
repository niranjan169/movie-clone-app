import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { getFavorites, removeFavorite } from "../utils/favorites";
import "../styles/Movies.css";

export default function Favorites() {
    const [movies, setMovies] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        setMovies(getFavorites());
    }, []);

    const handleRemove = (movieId) => {
        removeFavorite(movieId);
        setMovies(getFavorites()); // refresh UI
    };

    return (
        <div className="movies-page">
            <Navbar />

            <div style={{ padding: "30px" }}>
                <h2>❤️ My Favorites</h2>
            </div>

            <div className="movies-grid">
                {movies.length === 0 && (
                    <p style={{ padding: "30px", opacity: 0.8 }}>
                        No favorite movies added yet.
                    </p>
                )}

                {movies.map((movie) => (
                    <div
                        key={movie.id}
                        className="movie-card"
                        style={{ cursor: "pointer" }}
                        onClick={() => navigate(`/movie/${movie.id}`)}
                    >
                        {/* DISLIKE / REMOVE BUTTON */}
                        <button
                            className="dislike-btn"
                            onClick={(e) => {
                                e.stopPropagation(); // prevent navigation
                                handleRemove(movie.id);
                            }}
                            title="Remove from favorites"
                        >
                            💔
                        </button>

                        <img
                            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                            alt={movie.title}
                        />

                        <h4>{movie.title}</h4>
                    </div>
                ))}
            </div>
        </div>
    );
}
