import "../styles/Movies.css";

export default function TrailerModal({ trailerKey, onClose }) {
    if (!trailerKey) return null;

    return (
        <div className="trailer-overlay" onClick={onClose}>
            <div
                className="trailer-modal"
                onClick={(e) => e.stopPropagation()}
            >
                <button className="close-btn" onClick={onClose}>
                    ✕
                </button>

                <iframe
                    src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`}
                    title="Movie Trailer"
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                />
            </div>
        </div>
    );
}
