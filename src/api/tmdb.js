const API_KEY = "Paste Your API Key";
const BASE_URL = "https://api.themoviedb.org/3";

// 🔥 Popular Movies (with pagination)
export async function getPopularMovies(page = 1) {
    const res = await fetch(
        `${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}`
    );
    const data = await res.json();
    return data.results;
}

// 🔍 Search Movies
export async function searchMovies(query) {
    const res = await fetch(
        `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
            query
        )}`
    );
    const data = await res.json();
    return data.results;
}

// 🎬 Movie Details
export async function getMovieDetails(movieId) {
    const res = await fetch(
        `${BASE_URL}/movie/${movieId}?api_key=${API_KEY}`
    );
    return await res.json();
}

// ▶️ Movie Trailer (YouTube)
export async function getMovieVideos(movieId) {
    const res = await fetch(
        `${BASE_URL}/movie/${movieId}/videos?api_key=${API_KEY}`
    );
    const data = await res.json();

    return (
        data.results.find(
            (v) => v.site === "YouTube" && v.type === "Trailer"
        ) ||
        data.results.find((v) => v.site === "YouTube") ||
        null
    );
}

// 🎭 Cast & Crew
export async function getMovieCredits(movieId) {
    const res = await fetch(
        `${BASE_URL}/movie/${movieId}/credits?api_key=${API_KEY}`
    );
    return await res.json();
}

// 🎞 Similar Movies
export async function getSimilarMovies(movieId) {
    const res = await fetch(
        `${BASE_URL}/movie/${movieId}/similar?api_key=${API_KEY}`
    );
    const data = await res.json();
    return data.results;
}
