const axios = require("axios");
const { enrichMovie } = require("../services/tmdbService");

const ML_URL = process.env.ML_API_URL || "http://localhost:5001";

// ─── Helper: call Flask ───────────────────────────────────────────────────
const ml = async (path) => {
  const res = await axios.get(`${ML_URL}${path}`, { timeout: 10000 });
  return res.data;
};

// ─── Search  GET /api/movies/search?q=&limit= ────────────────────────────
exports.search = async (req, res) => {
  try {
    const { q = "", limit = 10 } = req.query;
    if (!q.trim())
      return res.status(400).json({ error: "Query 'q' is required" });

    const data = await ml(`/search?q=${encodeURIComponent(q)}&limit=${limit}`);
    res.json(data);
  } catch (err) {
    res.status(502).json({ error: "ML service error: " + err.message });
  }
};

// ─── Recommend  GET /api/movies/recommend?title=&n=&type= ────────────────
exports.recommend = async (req, res) => {
  try {
    const {
      title = "",
      n = 10,
      type = "hybrid",
      content_weight = 0.5,
      collab_weight = 0.5,
    } = req.query;

    if (!title.trim())
      return res.status(400).json({ error: "'title' is required" });

    const data = await ml(
      `/recommend?title=${encodeURIComponent(title)}&n=${n}&type=${type}` +
        `&content_weight=${content_weight}&collab_weight=${collab_weight}`,
    );
    res.json(data);
  } catch (err) {
    if (err.response?.status === 404) {
      return res
        .status(404)
        .json({ error: err.response.data?.error || "Movie not found" });
    }
    res.status(502).json({ error: "ML service error: " + err.message });
  }
};

// ─── Popular  GET /api/movies/popular?limit=&min_ratings= ────────────────
exports.popular = async (req, res) => {
  try {
    const { limit = 20, min_ratings = 50 } = req.query;
    const data = await ml(`/popular?limit=${limit}&min_ratings=${min_ratings}`);
    res.json(data);
  } catch (err) {
    res.status(502).json({ error: "ML service error: " + err.message });
  }
};

// ─── Genre  GET /api/movies/genre?name=&limit= ───────────────────────────
exports.byGenre = async (req, res) => {
  try {
    const { name = "", limit = 20 } = req.query;
    if (!name.trim())
      return res.status(400).json({ error: "'name' is required" });

    const data = await ml(
      `/genre?name=${encodeURIComponent(name)}&limit=${limit}`,
    );
    res.json(data);
  } catch (err) {
    if (err.response?.status === 404) {
      return res.status(404).json({ error: err.response.data?.error });
    }
    res.status(502).json({ error: "ML service error: " + err.message });
  }
};

// ─── All Genres  GET /api/movies/genres ──────────────────────────────────
exports.genres = async (req, res) => {
  try {
    const data = await ml("/genres");
    res.json(data);
  } catch (err) {
    res.status(502).json({ error: "ML service error: " + err.message });
  }
};

// ─── Movie detail  GET /api/movies/:id ───────────────────────────────────
// TMDB se poster, overview, cast, director, runtime sab enrich hoga
exports.detail = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await ml(`/movie/${id}`);

    // TMDB enrichment (non-blocking — agar fail ho toh bhi base data return hoga)
    const tmdb = await enrichMovie(data.title, data.year).catch(() => null);

    res.json({
      ...data,
      poster: tmdb?.poster || data.poster || null,
      backdrop: tmdb?.backdrop || null,
      overview: tmdb?.overview || data.overview || "No description available.",
      tagline: tmdb?.tagline || "",
      tmdb_rating: tmdb?.rating || null,
      vote_count: tmdb?.vote_count || null,
      runtime: tmdb?.runtime || data.runtime || null,
      language: tmdb?.language || null,
      cast: tmdb?.cast || data.cast || [],
      director: tmdb?.director || data.director || null,
    });
  } catch (err) {
    if (err.response?.status === 404)
      return res.status(404).json({ error: "Movie not found" });
    res.status(502).json({ error: "ML service error: " + err.message });
  }
};
