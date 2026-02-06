import { useEffect, useState } from "react";
import {
    addFavorite,
    removeFavorite,
    getFavorites,
} from "../utils/favorites";

export default function FavoriteButton({ movie }) {
    const [isFav, setIsFav] = useState(false);

    useEffect(() => {
        const favs = getFavorites();
        setIsFav(favs.some((m) => m.id === movie.id));
    }, [movie.id]);

    const toggleFavorite = () => {
        if (isFav) {
            removeFavorite(movie.id);
        } else {
            addFavorite(movie);
        }
        setIsFav(!isFav);
    };

    return (
        <button
            className={`fav-btn ${isFav ? "active" : ""}`}
            onClick={toggleFavorite}
            type="button"
        >
            ♥
        </button>
    );
}
