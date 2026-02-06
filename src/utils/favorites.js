const KEY = "favorites";

export function getFavorites() {
    return JSON.parse(localStorage.getItem(KEY)) || [];
}

export function isFavorite(movieId) {
    return getFavorites().some((m) => m.id === movieId);
}

export function addFavorite(movie) {
    const favs = getFavorites();
    localStorage.setItem(KEY, JSON.stringify([...favs, movie]));
}

export function removeFavorite(movieId) {
    const favs = getFavorites().filter((m) => m.id !== movieId);
    localStorage.setItem(KEY, JSON.stringify(favs));
}
