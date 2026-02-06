import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import Navbar from "../components/Navbar";
import RatingStars from "../components/RatingStars";

import {
    getMovieDetails,
    getMovieVideos,
    getMovieCredits,
    getSimilarMovies,
} from "../api/tmdb";

import {
    isFavorite,
    addFavorite,
    removeFavorite,
} from "../utils/favorites";

import "../styles/Movies.css";

export default function MovieDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [movie, setMovie] = useState(null);
    const [trailer, setTrailer] = useState(null);
    const [cast, setCast] = useState([]);
    const [director, setDirector] = useState(null);
    const [similar, setSimilar] = useState([]);
    const [fav, setFav] = useState(false);

    useEffect(() => {
        loadMovieDetails();
        // eslint-disable-next-line
    }, [id]);

    const loadMovieDetails = async () => {
        try {
            const movieData = await getMovieDetails(id);
            setMovie(movieData);
            setFav(isFavorite(movieData.id));

            const video = await getMovieVideos(id);
            setTrailer(video);

            const credits = await getMovieCredits(id);
            setCast(credits.cast.slice(0, 12));

            const dir = credits.crew.find(
                (p) => p.job === "Director"
            );
            setDirector(dir);

            const similarMovies = await getSimilarMovies(id);
            setSimilar(similarMovies.slice(0, 10));
        } catch (err) {
            console.error("Movie details error:", err);
        }
    };

    const toggleFavorite = () => {
        if (!movie) return;

        if (fav) {
            removeFavorite(movie.id);
            setFav(false);
        } else {
            addFavorite(movie);
            setFav(true);
        }
    };

    if (!movie) return null;

    return (
        <motion.div
            className="movies-page"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
        >
            <Navbar />

            {/* HERO SECTION */}
            {movie.backdrop_path && (
                <div
                    className="hero"
                    style={{
                        backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
                    }}
                >
                    {/* FAVORITE – TOP RIGHT */}
                    <button
                        onClick={toggleFavorite}
                        className={`fav-btn hero-fav ${fav ? "active" : ""}`}
                        title={fav ? "Remove from My List" : "Add to My List"}
                    >
                        {fav ? "❤️" : "🤍"}
                    </button>

                    <div className="hero-overlay">
                        <h1>{movie.title}</h1>

                        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                            <RatingStars rating={movie.vote_average} />
                            <span style={{ opacity: 0.8 }}>
                {movie.vote_average?.toFixed(1)} •{" "}
                                {movie.release_date?.slice(0, 4)} •{" "}
                                {movie.runtime} mins
              </span>
                        </div>

                        <p>{movie.overview}</p>
                    </div>
                </div>
            )}

            {/* DETAILS */}
            <div
                style={{
                    padding: "40px",
                    display: "flex",
                    gap: "30px",
                    flexWrap: "wrap",
                }}
            >
                {movie.poster_path && (
                    <img
                        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                        alt={movie.title}
                        style={{ width: "260px", borderRadius: "14px" }}
                    />
                )}

                <div style={{ maxWidth: "700px" }}>
                    <h2>{movie.title}</h2>

                    <p style={{ margin: "14px 0", opacity: 0.85 }}>
                        {movie.overview}
                    </p>

                    <p>
                        <strong>Genres:</strong>{" "}
                        {movie.genres.map((g) => g.name).join(", ")}
                    </p>

                    {director && (
                        <p>
                            <strong>Director:</strong> {director.name}
                        </p>
                    )}
                </div>
            </div>

            {/* TRAILER */}
            {trailer && (
                <div style={{ padding: "40px" }}>
                    <h2>Trailer</h2>

                    <div
                        style={{
                            marginTop: "20px",
                            maxWidth: "900px",
                            aspectRatio: "16 / 9",
                        }}
                    >
                        <iframe
                            src={`https://www.youtube.com/embed/${trailer.key}`}
                            title="Movie Trailer"
                            allowFullScreen
                            style={{
                                width: "100%",
                                height: "100%",
                                borderRadius: "12px",
                                border: "none",
                            }}
                        />
                    </div>
                </div>
            )}

            {/* CAST */}
            <div style={{ padding: "40px" }}>
                <h2>Cast & Crew</h2>

                <div className="cast-row">
                    {cast.map((actor) => (
                        <div key={actor.id} className="cast-card">
                            {actor.profile_path ? (
                                <img
                                    src={`https://image.tmdb.org/t/p/w185${actor.profile_path}`}
                                    alt={actor.name}
                                />
                            ) : (
                                <div className="cast-placeholder">No Image</div>
                            )}

                            <p className="cast-name">{actor.name}</p>
                            <p className="cast-character">{actor.character}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* SIMILAR MOVIES */}
            <div style={{ padding: "40px" }}>
                <h2>Similar Movies</h2>

                <div className="similar-row">
                    {similar.map((m) => (
                        <div
                            key={m.id}
                            className="similar-card"
                            onClick={() => navigate(`/movie/${m.id}`)}
                        >
                            {m.poster_path ? (
                                <img
                                    src={`https://image.tmdb.org/t/p/w300${m.poster_path}`}
                                    alt={m.title}
                                />
                            ) : (
                                <div className="similar-placeholder">No Image</div>
                            )}

                            <p className="similar-title">{m.title}</p>
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}
