import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MovieCard from "../components/MovieCard";
import { getWatchlist, removeFromWatchlist } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Watchlist() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [removingId, setRemovingId] = useState(null);

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    loadWatchlist();
  }, [user]);

  const loadWatchlist = async () => {
    try {
      const res = await getWatchlist();
      const data = res.data;
      const list = data.movies || data.watchlist || data.data || data || [];
      setWatchlist(Array.isArray(list) ? list : []);
    } catch {
      setWatchlist([]);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (movieId) => {
    setRemovingId(movieId);
    try {
      await removeFromWatchlist(movieId);
      setWatchlist((prev) =>
        prev.filter((m) => (m.movieId || m._id || m.id) !== movieId),
      );
    } catch {
      setWatchlist((prev) =>
        prev.filter((m) => (m.movieId || m._id || m.id) !== movieId),
      );
    } finally {
      setRemovingId(null);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=DM+Sans:wght@400;500;600&display=swap');

        .watchlist-page {
          max-width: 1200px;
          margin: 0 auto;
          padding: 2.5rem 1.5rem 5rem;
        }

        .watchlist-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          margin-bottom: 2.5rem;
          padding-bottom: 1.75rem;
          border-bottom: 1px solid rgba(255,255,255,0.04);
        }

        .watchlist-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(28px, 4vw, 40px);
          color: #f1f0f5;
          margin: 0 0 0.25rem;
          font-weight: 700;
          letter-spacing: -0.5px;
        }

        .watchlist-count {
          color: #374151;
          font-size: 13px;
          font-family: 'DM Sans', sans-serif;
          letter-spacing: 0.03em;
        }
        .watchlist-count span { color: #6b7280; }

        .sort-info {
          font-size: 12px;
          font-family: 'DM Sans', sans-serif;
          color: #374151;
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }

        .movie-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(155px, 1fr));
          gap: 20px;
        }

        .card-wrap {
          position: relative;
          transition: opacity 0.3s;
        }
        .card-wrap.removing { opacity: 0.3; pointer-events: none; }

        .remove-btn {
          position: absolute;
          top: 8px;
          left: 8px;
          width: 26px;
          height: 26px;
          border-radius: 4px;
          border: none;
          background: rgba(6,6,10,0.9);
          border: 1px solid rgba(230,57,70,0.3);
          color: #e63946;
          cursor: pointer;
          font-size: 14px;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
          z-index: 10;
          opacity: 0;
          transform: scale(0.8);
          backdrop-filter: blur(4px);
        }
        .card-wrap:hover .remove-btn {
          opacity: 1;
          transform: scale(1);
        }
        .remove-btn:hover {
          background: rgba(230,57,70,0.9);
          color: #fff;
          border-color: transparent;
        }

        .skeleton-card {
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

        .empty-state {
          text-align: center;
          padding: 6rem 0;
        }
        .empty-icon {
          width: 72px; height: 72px;
          border-radius: 16px;
          background: rgba(230,57,70,0.06);
          border: 1px solid rgba(230,57,70,0.12);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
        }
        .empty-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          color: #f1f0f5;
          font-size: 26px;
          font-weight: 600;
          margin: 0 0 0.5rem;
        }
        .empty-sub {
          color: #374151;
          font-size: 14px;
          font-family: 'DM Sans', sans-serif;
          margin: 0 0 2rem;
        }
        .browse-btn {
          background: #e63946;
          color: #fff;
          border: none;
          padding: 12px 28px;
          border-radius: 5px;
          font-family: 'DM Sans', sans-serif;
          font-weight: 600;
          font-size: 13px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.25s;
          box-shadow: 0 4px 20px rgba(230,57,70,0.25);
        }
        .browse-btn:hover { background: #c0303b; transform: translateY(-1px); }
      `}</style>

      <div className="watchlist-page">
        <div className="watchlist-header">
          <div>
            <h1 className="watchlist-title">My Watchlist</h1>
            <p className="watchlist-count">
              <span>{watchlist.length}</span>{" "}
              {watchlist.length === 1 ? "film" : "films"} saved
            </p>
          </div>
          {watchlist.length > 0 && (
            <p className="sort-info">Hover a card to remove</p>
          )}
        </div>

        {loading ? (
          <div className="movie-grid">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="skeleton-card" />
            ))}
          </div>
        ) : watchlist.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <path
                  d="M6 4h16a2 2 0 0 1 2 2v18l-8-4-8 4V6a2 2 0 0 1 2-2z"
                  stroke="#e63946"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h2 className="empty-title">Nothing saved yet</h2>
            <p className="empty-sub">
              Search for films and build your watchlist
            </p>
            <button onClick={() => navigate("/")} className="browse-btn">
              Browse Films
            </button>
          </div>
        ) : (
          <div className="movie-grid">
            {watchlist.map((movie, i) => {
              const mid = movie.movieId || movie._id || movie.id;
              return (
                <div
                  key={mid || i}
                  className={`card-wrap ${removingId === mid ? "removing" : ""}`}
                >
                  <MovieCard movie={movie} showAddWatchlist={false} />
                  <button
                    className="remove-btn"
                    onClick={() => handleRemove(mid)}
                    title="Remove from watchlist"
                  >
                    ×
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
