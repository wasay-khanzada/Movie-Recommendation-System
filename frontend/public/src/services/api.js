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
export const addToWatchlist = (movieId) => API.post("/watchlist", { movieId });
export const removeFromWatchlist = (movieId) =>
  API.delete(`/watchlist/${movieId}`);

// ─── Favorites / Ratings ─────────────────────────────────
export const rateMovie = (movieId, rating) =>
  API.post("/ratings", { movieId, rating });
export const getFavorites = () => API.get("/favorites");
export const toggleFavorite = (movieId) =>
  API.post("/favorites/toggle", { movieId });

export default API;
