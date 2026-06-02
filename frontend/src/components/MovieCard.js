import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { addToWatchlist } from "../services/api";

const TMDB_KEY = process.env.REACT_APP_TMDB_KEY;

const FALLBACK = `data:image/svg+xml,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="450" viewBox="0 0 300 450">
  <rect width="300" height="450" fill="#0d0d14"/>
  <text x="150" y="210" text-anchor="middle" fill="#e63946" font-size="48" font-family="sans-serif">🎬</text>
  <text x="150" y="260" text-anchor="middle" fill="#3a3a4a" font-size="14" font-family="sans-serif">No Poster</text>
</svg>`)}`;

const posterCache = {};

async function fetchTmdbPoster(title, year) {
  const cacheKey = `${title}-${year}`;
  if (posterCache[cacheKey] !== undefined) return posterCache[cacheKey];
  if (!TMDB_KEY) {
    posterCache[cacheKey] = null;
    return null;
  }
  try {
    const query = encodeURIComponent(title);
    const url = `https://api.themoviedb.org/3/search/movie?api_key=${TMDB_KEY}&query=${query}${year ? `&year=${year}` : ""}&page=1`;
    const res = await fetch(url);
    const data = await res.json();
    const path = data.results?.[0]?.poster_path || null;
    const result = path ? `https://image.tmdb.org/t/p/w300${path}` : null;
    posterCache[cacheKey] = result;
    return result;
  } catch {
    posterCache[cacheKey] = null;
    return null;
  }
}

export default function MovieCard({ movie, showAddWatchlist = true }) {
  const navigate = useNavigate();
  const [added, setAdded] = useState(false);
  const [hover, setHover] = useState(false);
  const [poster, setPoster] = useState(null);

  const title = movie.title || movie.name || "Unknown";
  const rating = movie.avg_rating || movie.vote_average || movie.rating || 0;
  const year = movie.year || movie.release_date?.substring(0, 4) || "";
  const genreStr = movie.genres || "";
  const genreList =
    typeof genreStr === "string"
      ? genreStr.split("|")
      : Array.isArray(genreStr)
        ? genreStr
        : [];
  const id = movie.movieId || movie._id || movie.id;

  useEffect(() => {
    if (movie.poster_path) {
      setPoster(`https://image.tmdb.org/t/p/w300${movie.poster_path}`);
      return;
    }
    if (movie.poster) {
      setPoster(movie.poster);
      return;
    }
    fetchTmdbPoster(title, year).then(setPoster);
  }, [title, year, movie.poster_path, movie.poster]);

  const handleWatchlist = async (e) => {
    e.stopPropagation();
    try {
      await addToWatchlist(movie);
      setAdded(true);
    } catch (err) {
      console.error("Watchlist error:", err?.response?.data || err.message);
      if (err?.response?.status === 400) setAdded(true);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600&family=DM+Sans:wght@400;500;600&display=swap');

        .movie-card {
          position: relative;
          cursor: pointer;
          border-radius: 8px;
          overflow: hidden;
          background: #0d0d14;
          border: 1px solid rgba(255,255,255,0.05);
          transition: border-color 0.3s, transform 0.3s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.3s;
        }
        .movie-card:hover {
          border-color: rgba(230,57,70,0.35);
          transform: translateY(-6px);
          box-shadow: 0 16px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(230,57,70,0.15);
        }

        .movie-poster-wrap {
          position: relative;
          aspect-ratio: 2/3;
          overflow: hidden;
          background: #080810;
        }

        .movie-poster {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s cubic-bezier(0.25,0.46,0.45,0.94);
        }
        .movie-card:hover .movie-poster { transform: scale(1.06); }

        .movie-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(6,6,10,0.97) 0%, rgba(6,6,10,0.3) 50%, transparent 100%);
          opacity: 0;
          transition: opacity 0.35s;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 14px;
        }
        .movie-card:hover .movie-overlay { opacity: 1; }

        .watchlist-btn {
          width: 100%;
          padding: 9px;
          border-radius: 4px;
          border: none;
          font-family: 'DM Sans', sans-serif;
          font-weight: 600;
          font-size: 12px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.2s;
        }
        .watchlist-btn.add {
          background: #e63946;
          color: #fff;
        }
        .watchlist-btn.add:hover { background: #c0303b; }
        .watchlist-btn.added {
          background: rgba(21,128,61,0.25);
          color: #86efac;
          border: 1px solid rgba(21,128,61,0.4);
          cursor: default;
        }

        .rating-badge {
          position: absolute;
          top: 10px;
          right: 10px;
          background: rgba(6,6,10,0.88);
          border: 1px solid rgba(255,215,0,0.2);
          border-radius: 4px;
          padding: 3px 8px;
          display: flex;
          align-items: center;
          gap: 4px;
          backdrop-filter: blur(8px);
        }

        .movie-info {
          padding: 11px 12px 14px;
          border-top: 1px solid rgba(255,255,255,0.04);
        }

        .movie-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          color: #f1f0f5;
          font-weight: 600;
          font-size: 15px;
          margin: 0 0 3px;
          line-height: 1.3;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .movie-meta {
          color: #4b5563;
          font-size: 11px;
          font-family: 'DM Sans', sans-serif;
          letter-spacing: 0.03em;
          margin: 0;
        }

        .genre-pill {
          display: inline-block;
          background: rgba(230,57,70,0.1);
          color: rgba(230,57,70,0.7);
          border-radius: 3px;
          padding: 1px 6px;
          font-size: 10px;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          font-weight: 500;
        }
      `}</style>

      <div
        className="movie-card"
        onClick={() => navigate(`/movie/${id}`)}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <div className="movie-poster-wrap">
          <img
            src={poster || FALLBACK}
            alt={title}
            className="movie-poster"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = FALLBACK;
            }}
          />

          <div className="movie-overlay">
            {showAddWatchlist && (
              <button
                onClick={handleWatchlist}
                className={`watchlist-btn ${added ? "added" : "add"}`}
              >
                {added ? "✓ In Watchlist" : "+ Watchlist"}
              </button>
            )}
          </div>

          {rating > 0 && (
            <div className="rating-badge">
              <span style={{ color: "#ffd700", fontSize: 10 }}>★</span>
              <span
                style={{
                  color: "#f1f0f5",
                  fontSize: 12,
                  fontWeight: 600,
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                {Number(rating).toFixed(1)}
              </span>
            </div>
          )}
        </div>

        <div className="movie-info">
          <p className="movie-title" title={title}>
            {title}
          </p>
          <p className="movie-meta">
            {year}
            {genreList.length > 0 && (
              <>
                {" "}
                &nbsp;<span className="genre-pill">{genreList[0]}</span>
              </>
            )}
          </p>
        </div>
      </div>
    </>
  );
}
