import axios from "axios";

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:5000/api",
  timeout: 10000,
});

// Attach JWT token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ─── Auth ────────────────────────────────────────────────
export const signup = (data) => API.post("/auth/register", data);
export const login = (data) => API.post("/auth/login", data);

// ─── Movies ──────────────────────────────────────────────
export const searchMovies = (query) => API.get(`/movies/search?q=${query}`);
export const getMovieById = (id) => API.get(`/movies/${id}`);
export const getPopularMovies = () => API.get("/movies/popular");

// ─── Recommendations (ML Engine) ─────────────────────────
export const getRecommendations = (title) =>
  API.get(`/movies/recommend`, {
    params: { title, n: 8, type: "hybrid" },
  });
export const getPersonalRecommendations = () => API.get("/recommend/personal");

// ─── Watchlist ───────────────────────────────────────────
export const getWatchlist = () => API.get("/watchlist");

// ✅ Poora movie object bhejo taake title + genres bhi save hon
export const addToWatchlist = (movie) => {
  if (typeof movie !== "object" || movie === null) {
    return API.post("/watchlist", { movieId: movie });
  }
  const movieId = movie.movieId || movie._id || movie.id;
  const title = movie.title || movie.name || "Unknown";
  const genres =
    typeof movie.genres === "string"
      ? movie.genres
      : Array.isArray(movie.genres)
        ? movie.genres.join("|")
        : "";
  const year = movie.year || movie.release_date?.substring(0, 4) || null;

  return API.post("/watchlist", { movieId, title, genres, year });
};

export const removeFromWatchlist = (movieId) =>
  API.delete(`/watchlist/${movieId}`);

// ✅ NEW: Kisi specific movie ka watchlist status check karo
export const checkWatchlistStatus = (movieId) =>
  API.get(`/watchlist/check/${movieId}`);

// ─── Ratings ─────────────────────────────────────────────
// ✅ Rating save karo
export const rateMovie = (movieId, rating) =>
  API.post("/ratings", { movieId, rating });

// ✅ NEW: Kisi movie ki user ki existing rating fetch karo
export const getMyRating = (movieId) => API.get(`/ratings/${movieId}`);

// ─── Favorites ───────────────────────────────────────────
export const getFavorites = () => API.get("/favorites");
export const toggleFavorite = (movieId) =>
  API.post("/favorites/toggle", { movieId });

export default API;
