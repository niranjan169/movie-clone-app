import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import FavoriteButton from "../components/FavoriteButton";
import TrailerModal from "../components/TrailerModal";
import {
    getPopularMovies,
    searchMovies,
    getMovieVideos,
} from "../api/tmdb";
import "../styles/Movies.css";

export default function Movies() {
    const [movies, setMovies] = useState([]);
    const [hero, setHero] = useState(null);
    const [trailerKey, setTrailerKey] = useState(null);
    const [page, setPage] = useState(1);
    const [isSearching, setIsSearching] = useState(false);

    // Load initial movies
    useEffect(() => {
        loadPopularMovies(1);
    }, []);

    // Load popular movies (pagination)
    const loadPopularMovies = async (pageNum = 1) => {
        const data = await getPopularMovies(pageNum);

        if (pageNum === 1) {
            setMovies(data);
            setHero(data[0]);
        } else {
            setMovies((prev) => [...prev, ...data]);
        }
    };

    // Search movies
    const handleSearch = async (query) => {
        if (!query.trim()) {
            setIsSearching(false);
            setPage(1);
            loadPopularMovies(1);
        } else {
            setIsSearching(true);
            const results = await searchMovies(query);
            setMovies(results);
            setHero(results[0]);
        }
    };

    // Load more movies
    const loadMoreMovies = () => {
        if (isSearching) return;

        const nextPage = page + 1;
        setPage(nextPage);
        loadPopularMovies(nextPage);
    };

    // Watch trailer (hero)
    const handleWatchTrailer = async () => {
        if (!hero) return;

        const trailer = await getMovieVideos(hero.id);
        if (trailer) {
            setTrailerKey(trailer.key);
        } else {
            alert("Trailer not available");
        }
    };

    return (
        <div className="movies-page">
            {/* NAVBAR */}
            <Navbar onSearch={handleSearch} />

            {/* HERO SECTION */}
            {hero && hero.backdrop_path && (
                <div
                    className="hero"
                    style={{
                        backgroundImage: `url(https://image.tmdb.org/t/p/original${hero.backdrop_path})`,
                    }}
                >
                    <div className="hero-overlay">
                        <h1>{hero.title}</h1>
                        <p>{hero.overview}</p>
                        <button onClick={handleWatchTrailer}>
                            ▶ Watch Trailer
                        </button>
                    </div>
                </div>
            )}

            {/* MOVIES GRID */}
            <div className="movies-grid">
                {movies.map((movie) => (
                    <div key={movie.id} className="movie-card">
                        {/* Favorite button (works independently) */}
                        <FavoriteButton movie={movie} />

                        {/* CLICKABLE AREA */}
                        <Link to={`/movie/${movie.id}`} className="movie-link">
                            {/* Poster */}
                            {movie.poster_path ? (
                                <img
                                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                                    alt={movie.title}
                                />
                            ) : (
                                <div
                                    className="no-image"
                                    style={{
                                        height: "270px",
                                        background: "#111",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                    }}
                                >
                                    No Image
                                </div>
                            )}

                            {/* Hover Info (does NOT block click) */}
                            <div className="movie-info">
                                <h4>{movie.title}</h4>
                                <p className="meta">
                                    ⭐ {movie.vote_average?.toFixed(1)} •{" "}
                                    {movie.release_date?.slice(0, 4)}
                                </p>
                                <p className="overview">{movie.overview}</p>
                            </div>
                        </Link>
                    </div>
                ))}
            </div>

            {/* LOAD MORE */}
            {!isSearching && (
                <div style={{ textAlign: "center", padding: "40px" }}>
                    <button
                        onClick={loadMoreMovies}
                        style={{
                            padding: "12px 30px",
                            borderRadius: "999px",
                            border: "none",
                            background: "#fb7185",
                            color: "white",
                            fontSize: "15px",
                            fontWeight: "600",
                            cursor: "pointer",
                        }}
                    >
                        Load More Movies
                    </button>
                </div>
            )}

            {/* TRAILER MODAL */}
            {trailerKey && (
                <TrailerModal
                    trailerKey={trailerKey}
                    onClose={() => setTrailerKey(null)}
                />
            )}
        </div>
    );
}
