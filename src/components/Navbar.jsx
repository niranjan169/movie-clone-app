import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import "../styles/Movies.css";

export default function Navbar({ onSearch }) {
    const { theme, toggleTheme } = useTheme();
    const location = useLocation();

    return (
        <nav className="navbar">
            {/* LEFT: LOGO */}
            <div className="nav-left">
                <h2>MovieVerse</h2>
            </div>

            {/* CENTER: SEARCH (only on movies page) */}
            {onSearch && (
                <div className="nav-center">
                    <input
                        type="text"
                        placeholder="Search movies..."
                        className="search-input"
                        onChange={(e) => onSearch(e.target.value)}
                    />
                </div>
            )}

            {/* RIGHT: ACTIONS */}
            <div className="nav-right">
                {/* MY LIST */}
                <Link
                    to="/favorites"
                    className={`mylist-btn ${
                        location.pathname === "/favorites" ? "active" : ""
                    }`}
                >
                    <span className="icon">♥</span>
                    <span className="text">My List</span>
                </Link>

                {/* THEME TOGGLE */}
                <button
                    onClick={toggleTheme}
                    className="theme-toggle"
                    title="Toggle theme"
                >
                    {theme === "dark" ? "☀️" : "🌙"}
                </button>
            </div>
        </nav>
    );
}
