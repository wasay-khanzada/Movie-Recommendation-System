const axios = require("axios");

const TMDB_KEY = process.env.TMDB_API_KEY;
const BASE = "https://api.themoviedb.org/3";
const IMG_W500 = "https://image.tmdb.org/t/p/w500";
const IMG_ORIG = "https://image.tmdb.org/t/p/original";

/**
 * enrichMovie(title, year)
 * TMDB se poster, backdrop, overview, cast, director, runtime fetch karo.
 * Returns null agar kuch nahi mila ya API key missing hai.
 */
exports.enrichMovie = async (title, year) => {
  if (!TMDB_KEY) {
    console.warn("TMDB_API_KEY not set in .env — skipping enrichment");
    return null;
  }

  try {
    // MovieLens titles mein year kabhi kabhi "(1994)" format mein hota hai — strip karo
    const cleanTitle = title.replace(/\s*\(\d{4}\)\s*$/, "").trim();

    const searchRes = await axios.get(`${BASE}/search/movie`, {
      params: {
        api_key: TMDB_KEY,
        query: cleanTitle,
        year: year || undefined,
        language: "en-US",
      },
      timeout: 8000,
    });

    const match = searchRes.data.results?.[0];
    if (!match) return null;

    // Full detail + credits parallel fetch
    const [detailRes, creditsRes] = await Promise.all([
      axios.get(`${BASE}/movie/${match.id}`, {
        params: { api_key: TMDB_KEY, language: "en-US" },
        timeout: 8000,
      }),
      axios.get(`${BASE}/movie/${match.id}/credits`, {
        params: { api_key: TMDB_KEY },
        timeout: 8000,
      }),
    ]);

    const d = detailRes.data;
    const cast = creditsRes.data.cast?.slice(0, 6).map((c) => c.name) || [];
    const director =
      creditsRes.data.crew?.find((c) => c.job === "Director")?.name || null;

    return {
      tmdb_id: d.id,
      poster: d.poster_path ? `${IMG_W500}${d.poster_path}` : null,
      backdrop: d.backdrop_path ? `${IMG_ORIG}${d.backdrop_path}` : null,
      overview: d.overview || null,
      tagline: d.tagline || null,
      rating: d.vote_average ? d.vote_average.toFixed(1) : null,
      vote_count: d.vote_count || null,
      runtime: d.runtime || null,
      language: d.original_language?.toUpperCase() || null,
      cast,
      director,
    };
  } catch (err) {
    console.error("TMDB enrichMovie error:", err.message);
    return null;
  }
};
