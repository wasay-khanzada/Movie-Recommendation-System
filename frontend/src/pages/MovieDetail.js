import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import MovieCard from "../components/MovieCard";
import {
  getMovieById,
  getRecommendations,
  addToWatchlist,
  checkWatchlistStatus,
  toggleFavorite,
  rateMovie,
  getMyRating,
} from "../services/api";

const FALLBACK_POSTER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='600' viewBox='0 0 400 600'%3E%3Crect width='400' height='600' fill='%230d0d14'/%3E%3Crect x='160' y='240' width='80' height='60' rx='6' fill='none' stroke='%23e63946' stroke-width='2'/%3E%3Ctext x='200' y='330' font-family='sans-serif' font-size='13' fill='%23e63946' text-anchor='middle'%3ENo Poster%3C/text%3E%3C/svg%3E";

function normalizeGenres(raw) {
  if (!raw) return [];
  if (typeof raw === "string")
    return raw
      .split(/[|,]/)
      .map((s) => s.trim())
      .filter(Boolean);
  if (Array.isArray(raw)) return raw;
  return [];
}
function extractArray(data) {
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data.recommendations)) return data.recommendations;
  if (data && Array.isArray(data.movies)) return data.movies;
  if (data && Array.isArray(data.results)) return data.results;
  return [];
}

export default function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [recLoading, setRecLoading] = useState(false);
  const [inWatchlist, setInWatchlist] = useState(false);
  const [isFav, setIsFav] = useState(false);
  const [userRating, setUserRating] = useState(0);
  const [ratingLoading, setRatingLoading] = useState(false);
  const [error, setError] = useState("");
  const [hoverRating, setHoverRating] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    loadMovie();
  }, [id]);

  const loadMovie = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await getMovieById(id);
      const movieData = res.data?.movie || res.data || null;
      setMovie(movieData);
      if (movieData) {
        const movieId =
          movieData.movieId || movieData._id || movieData.id || id;
        try {
          const wRes = await checkWatchlistStatus(movieId);
          setInWatchlist(wRes.data?.inWatchlist || false);
        } catch {
          setInWatchlist(false);
        }
        try {
          const rRes = await getMyRating(movieId);
          setUserRating(rRes.data?.rating || 0);
        } catch {
          setUserRating(0);
        }
        loadRecommendations(movieData.title);
      }
    } catch {
      setError("Could not load movie details.");
    } finally {
      setLoading(false);
    }
  };

  const loadRecommendations = async (movieTitle) => {
    setRecLoading(true);
    try {
      const res = await getRecommendations(movieTitle);
      setRecommendations(extractArray(res.data));
    } catch {
      setRecommendations([]);
    } finally {
      setRecLoading(false);
    }
  };

  const handleWatchlist = async () => {
    try {
      await addToWatchlist(movie);
      setInWatchlist(true);
    } catch (err) {
      if (err?.response?.status === 400) setInWatchlist(true);
    }
  };

  const handleFavorite = async () => {
    try {
      await toggleFavorite(id);
    } catch {}
    setIsFav((prev) => !prev);
  };

  const handleRating = async (n) => {
    setUserRating(n);
    setRatingLoading(true);
    try {
      const movieId = movie?.movieId || movie?._id || movie?.id || id;
      await rateMovie(movieId, n);
    } catch (err) {
      console.error("Rating save error:", err?.response?.data || err.message);
    } finally {
      setRatingLoading(false);
    }
  };

  if (loading)
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "60vh",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              width: 40,
              height: 40,
              border: "2px solid rgba(230,57,70,0.2)",
              borderTopColor: "#e63946",
              borderRadius: "50%",
              animation: "spin 0.8s linear infinite",
              margin: "0 auto 1rem",
            }}
          />
          <p
            style={{
              color: "#374151",
              fontSize: 14,
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Loading…
          </p>
        </div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );

  if (error || !movie)
    return (
      <div
        style={{
          maxWidth: 1200,
          margin: "4rem auto",
          padding: "0 1.5rem",
          textAlign: "center",
        }}
      >
        <p
          style={{
            color: "#e63946",
            fontSize: 18,
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          {error || "Movie not found."}
        </p>
        <button
          onClick={() => navigate("/")}
          style={{
            marginTop: 16,
            background: "#e63946",
            color: "#fff",
            border: "none",
            padding: "10px 24px",
            borderRadius: 6,
            cursor: "pointer",
            fontWeight: 600,
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          ← Back to Home
        </button>
      </div>
    );

  const poster = movie.poster_path
    ? `https://image.tmdb.org/t/p/w400${movie.poster_path}`
    : movie.poster || FALLBACK_POSTER;
  const backdrop = movie.backdrop || null;
  const rating = movie.tmdb_rating || movie.vote_average || movie.rating || 0;
  const year = movie.release_date?.substring(0, 4) || movie.year || "";
  const genres = normalizeGenres(movie.genres);
  const overview =
    movie.overview || movie.description || "No description available.";
  const runtime = movie.runtime ? `${movie.runtime} min` : "";
  const director = movie.director || null;
  const cast = Array.isArray(movie.cast) ? movie.cast : [];
  const tagline = movie.tagline || "";
  const language = movie.language || null;
  const voteCount = movie.vote_count || null;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,500&family=DM+Sans:wght@400;500;600&display=swap');

        .detail-back-btn {
          background: transparent;
          border: 1px solid rgba(255,255,255,0.07);
          color: #4b5563;
          padding: 8px 16px;
          border-radius: 4px;
          cursor: pointer;
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          font-family: 'DM Sans', sans-serif;
          margin-bottom: 2.5rem;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: all 0.2s;
        }
        .detail-back-btn:hover { border-color: rgba(255,255,255,0.15); color: #9ca3af; }

        .genre-tag {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          color: #6b7280;
          padding: 4px 12px;
          border-radius: 3px;
          font-size: 12px;
          font-family: 'DM Sans', sans-serif;
          letter-spacing: 0.04em;
        }

        .meta-pill {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 4px;
          padding: 4px 10px;
          font-size: 12px;
          color: #6b7280;
          font-family: 'DM Sans', sans-serif;
          letter-spacing: 0.03em;
        }

        .rating-star-btn {
          width: 34px;
          height: 34px;
          border-radius: 4px;
          border: 1px solid rgba(255,255,255,0.07);
          background: rgba(13,13,20,0.8);
          color: #374151;
          cursor: pointer;
          font-size: 12px;
          font-weight: 600;
          font-family: 'DM Sans', sans-serif;
          transition: all 0.15s;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .rating-star-btn.filled {
          background: rgba(230,57,70,0.15);
          border-color: rgba(230,57,70,0.35);
          color: #e63946;
        }
        .rating-star-btn:hover {
          border-color: rgba(230,57,70,0.5);
          color: #e63946;
          transform: translateY(-2px);
        }

        .watchlist-action-btn {
          padding: 12px 26px;
          border-radius: 5px;
          border: none;
          font-family: 'DM Sans', sans-serif;
          font-weight: 600;
          font-size: 13px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.25s;
        }
        .watchlist-action-btn.add {
          background: #e63946;
          color: #fff;
          box-shadow: 0 4px 20px rgba(230,57,70,0.25);
        }
        .watchlist-action-btn.add:hover { background: #c0303b; transform: translateY(-1px); }
        .watchlist-action-btn.added {
          background: rgba(21,128,61,0.12);
          color: #86efac;
          border: 1px solid rgba(21,128,61,0.3);
          cursor: default;
        }

        .fav-btn {
          width: 46px; height: 46px;
          border-radius: 5px;
          border: 1px solid rgba(255,255,255,0.08);
          background: transparent;
          font-size: 20px;
          cursor: pointer;
          transition: all 0.2s;
          display: flex; align-items: center; justify-content: center;
        }
        .fav-btn:hover { border-color: rgba(255,215,0,0.3); transform: scale(1.05); }
        .fav-btn.active { border-color: rgba(255,215,0,0.4); background: rgba(255,215,0,0.06); }

        .rec-section-badge {
          background: rgba(230,57,70,0.08);
          border: 1px solid rgba(230,57,70,0.18);
          color: #e63946;
          font-size: 10px;
          font-weight: 700;
          font-family: 'DM Sans', sans-serif;
          padding: 3px 10px;
          border-radius: 3px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        .rec-skeleton {
          aspect-ratio: 2/3;
          background: rgba(13,13,20,0.8);
          border-radius: 8px;
          border: 1px solid rgba(255,255,255,0.04);
          animation: skeleton-pulse 1.8s ease-in-out infinite;
        }
        @keyframes skeleton-pulse {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 0.9; }
        }

        .overview-text {
          font-family: 'DM Sans', sans-serif;
          color: #9ca3af;
          font-size: 15px;
          line-height: 1.8;
          margin: 0 0 1.75rem;
        }

        .meta-label {
          color: #374151;
          font-size: 13px;
          font-family: 'DM Sans', sans-serif;
          margin-bottom: 0.5rem;
        }
        .meta-label strong { color: #9ca3af; font-weight: 500; }

        .divider { height: 1px; background: rgba(255,255,255,0.04); margin: 2rem 0; }

        .section-divider {
          width: 40px; height: 2px;
          background: #e63946; border-radius: 2px;
        }
      `}</style>

      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "2rem 1.5rem 5rem",
          position: "relative",
        }}
      >
        {backdrop && (
          <div
            style={{
              position: "fixed",
              inset: 0,
              zIndex: -1,
              backgroundImage: `url(${backdrop})`,
              backgroundSize: "cover",
              backgroundPosition: "center top",
              opacity: 0.05,
              filter: "blur(4px)",
              pointerEvents: "none",
            }}
          />
        )}

        <button onClick={() => navigate(-1)} className="detail-back-btn">
          ← Back
        </button>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "260px 1fr",
            gap: "3rem",
            marginBottom: "4rem",
          }}
        >
          {/* Poster */}
          <div>
            <div
              style={{
                position: "relative",
                borderRadius: 10,
                overflow: "hidden",
                border: "1px solid rgba(255,255,255,0.07)",
                boxShadow: "0 24px 64px rgba(0,0,0,0.6)",
              }}
            >
              <img
                src={poster}
                alt={movie.title}
                style={{ width: "100%", display: "block" }}
                onError={(e) => {
                  e.target.src = FALLBACK_POSTER;
                }}
              />
            </div>
          </div>

          {/* Details */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-start",
            }}
          >
            {/* Title */}
            <h1
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "clamp(28px,4vw,44px)",
                color: "#f1f0f5",
                margin: "0 0 0.25rem",
                lineHeight: 1.1,
                letterSpacing: "-0.5px",
                fontWeight: 700,
              }}
            >
              {movie.title}
            </h1>
            {tagline && (
              <p
                style={{
                  color: "#4b5563",
                  fontStyle: "italic",
                  fontSize: 14,
                  margin: "0 0 1.25rem",
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: 17,
                }}
              >
                "{tagline}"
              </p>
            )}

            {/* Meta row */}
            <div
              style={{
                display: "flex",
                gap: 8,
                alignItems: "center",
                marginBottom: "1.5rem",
                flexWrap: "wrap",
              }}
            >
              {year && <span className="meta-pill">{year}</span>}
              {runtime && <span className="meta-pill">{runtime}</span>}
              {language && (
                <span className="meta-pill">{language.toUpperCase()}</span>
              )}
              {rating > 0 && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    background: "rgba(255,215,0,0.06)",
                    border: "1px solid rgba(255,215,0,0.15)",
                    padding: "4px 12px",
                    borderRadius: 4,
                  }}
                >
                  <span style={{ color: "#ffd700", fontSize: 13 }}>★</span>
                  <span
                    style={{
                      color: "#f1f0f5",
                      fontWeight: 700,
                      fontSize: 15,
                      fontFamily: "'DM Sans', sans-serif",
                    }}
                  >
                    {Number(rating).toFixed(1)}
                  </span>
                  <span
                    style={{
                      color: "#374151",
                      fontSize: 12,
                      fontFamily: "'DM Sans', sans-serif",
                    }}
                  >
                    /10
                  </span>
                  {voteCount && (
                    <span
                      style={{
                        color: "#374151",
                        fontSize: 11,
                        fontFamily: "'DM Sans', sans-serif",
                      }}
                    >
                      ({voteCount.toLocaleString()})
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Genres */}
            {genres.length > 0 && (
              <div
                style={{
                  display: "flex",
                  gap: 6,
                  flexWrap: "wrap",
                  marginBottom: "1.75rem",
                }}
              >
                {genres.map((g, i) => (
                  <span key={i} className="genre-tag">
                    {typeof g === "object" && g !== null ? g.name : g}
                  </span>
                ))}
              </div>
            )}

            <p className="overview-text">{overview}</p>

            {director && (
              <p className="meta-label" style={{ marginBottom: "0.4rem" }}>
                <strong>Director</strong> &nbsp; {director}
              </p>
            )}
            {cast.length > 0 && (
              <p className="meta-label" style={{ marginBottom: "1.75rem" }}>
                <strong>Cast</strong> &nbsp;{" "}
                {cast
                  .slice(0, 6)
                  .map((a) => (typeof a === "object" ? a.name : a))
                  .join(", ")}
              </p>
            )}

            <div className="divider" />

            {/* Action Buttons */}
            <div
              style={{
                display: "flex",
                gap: 10,
                flexWrap: "wrap",
                marginBottom: "1.75rem",
              }}
            >
              <button
                onClick={handleWatchlist}
                disabled={inWatchlist}
                className={`watchlist-action-btn ${inWatchlist ? "added" : "add"}`}
              >
                {inWatchlist ? "✓ In Watchlist" : "+ Watchlist"}
              </button>
              <button
                onClick={handleFavorite}
                className={`fav-btn ${isFav ? "active" : ""}`}
                title="Favourite"
              >
                {isFav ? "★" : "☆"}
              </button>
            </div>

            {/* Rating */}
            <div>
              <p
                style={{
                  color: "#374151",
                  fontSize: 11,
                  fontFamily: "'DM Sans', sans-serif",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  marginBottom: 10,
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                Your Rating
                {ratingLoading && (
                  <span style={{ color: "#374151", fontSize: 11 }}>
                    saving…
                  </span>
                )}
                {userRating > 0 && !ratingLoading && (
                  <span style={{ color: "#15803d", fontSize: 11 }}>
                    ✓ saved
                  </span>
                )}
              </p>
              <div style={{ display: "flex", gap: 5 }}>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                  <button
                    key={n}
                    onClick={() => handleRating(n)}
                    onMouseEnter={() => setHoverRating(n)}
                    onMouseLeave={() => setHoverRating(0)}
                    className={`rating-star-btn ${(hoverRating || userRating) >= n ? "filled" : ""}`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Recommendations */}
        <section>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              marginBottom: "1.75rem",
            }}
          >
            <div className="section-divider" />
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 26,
                color: "#f1f0f5",
                margin: 0,
                fontWeight: 600,
                letterSpacing: "-0.3px",
              }}
            >
              You Might Also Like
            </h2>
            <span className="rec-section-badge">ML Powered</span>
          </div>
          <p
            style={{
              color: "#374151",
              fontSize: 13,
              fontFamily: "'DM Sans', sans-serif",
              margin: "0 0 1.75rem",
            }}
          >
            Because you're watching{" "}
            <span style={{ color: "#9ca3af" }}>{movie.title}</span>
          </p>

          {recLoading ? (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(155px, 1fr))",
                gap: 20,
              }}
            >
              {[...Array(6)].map((_, i) => (
                <div key={i} className="rec-skeleton" />
              ))}
            </div>
          ) : recommendations.length === 0 ? (
            <div
              style={{
                background: "rgba(13,13,20,0.6)",
                border: "1px solid rgba(255,255,255,0.05)",
                borderRadius: 8,
                padding: "2.5rem",
                textAlign: "center",
              }}
            >
              <p
                style={{
                  color: "#374151",
                  margin: 0,
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 14,
                }}
              >
                No recommendations yet — check back after rating some films.
              </p>
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(155px, 1fr))",
                gap: 20,
              }}
            >
              {recommendations.map((rec, i) => (
                <MovieCard key={rec._id || rec.id || i} movie={rec} />
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  );
}
