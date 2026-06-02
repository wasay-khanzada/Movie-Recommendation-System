import React, { useState, useEffect } from "react";
import SearchBar from "../components/SearchBar";
import MovieCard from "../components/MovieCard";
import { searchMovies, getPopularMovies } from "../services/api";

const DEMO_MOVIES = [
  {
    id: "1",
    title: "Interstellar",
    year: "2014",
    rating: 8.6,
    genres: ["Sci-Fi"],
    poster:
      "https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg",
  },
  {
    id: "2",
    title: "Inception",
    year: "2010",
    rating: 8.8,
    genres: ["Sci-Fi"],
    poster:
      "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",
  },
  {
    id: "3",
    title: "The Dark Knight",
    year: "2008",
    rating: 9.0,
    genres: ["Action"],
    poster:
      "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg",
  },
  {
    id: "4",
    title: "The Matrix",
    year: "1999",
    rating: 8.7,
    genres: ["Sci-Fi"],
    poster: null,
  },
  {
    id: "5",
    title: "Avengers: Endgame",
    year: "2019",
    rating: 8.4,
    genres: ["Action"],
    poster:
      "https://m.media-amazon.com/images/M/MV5BMTc5MDE2ODcwNV5BMl5BanBnXkFtZTgwMzI2NzQ2NzM@._V1_SX300.jpg",
  },
  {
    id: "6",
    title: "WALL·E",
    year: "2008",
    rating: 8.4,
    genres: ["Animation"],
    poster:
      "https://m.media-amazon.com/images/M/MV5BMjExMTg5OTU0NF5BMl5BanBnXkFtZTcwMjMxMzMzMw@@._V1_SX300.jpg",
  },
  {
    id: "7",
    title: "Fight Club",
    year: "1999",
    rating: 8.8,
    genres: ["Drama"],
    poster:
      "https://m.media-amazon.com/images/M/MV5BNDIzNDU0YzEtYzE5Ni00ZjlkLTk5ZjgtNjM3NWE4YzA3Nzk3XkEyXkFqcGdeQXVyMjUzOTY1NTc@._V1_SX300.jpg",
  },
  {
    id: "8",
    title: "Forrest Gump",
    year: "1994",
    rating: 8.8,
    genres: ["Drama"],
    poster:
      "https://m.media-amazon.com/images/M/MV5BNWIwODRlZTUtY2U3ZS00Yzg1LWJhNzYtMmZiYmEyNmU1NjMzXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg",
  },
];

function extractMoviesArray(data) {
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data.movies)) return data.movies;
  if (data && Array.isArray(data.results)) return data.results;
  if (data && Array.isArray(data.data)) return data.data;
  return [];
}

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [popular, setPopular] = useState(DEMO_MOVIES);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getPopularMovies()
      .then((res) => {
        const extracted = extractMoviesArray(res.data);
        setPopular(extracted.length > 0 ? extracted : DEMO_MOVIES);
      })
      .catch(() => setPopular(DEMO_MOVIES));
  }, []);

  const handleSearch = async (query) => {
    setLoading(true);
    setError("");
    setSearched(true);
    try {
      const res = await searchMovies(query);
      const extracted = extractMoviesArray(res.data);
      setMovies(extracted);
    } catch {
      setError("Search failed. Showing demo results.");
      setMovies(
        DEMO_MOVIES.filter((m) =>
          m.title.toLowerCase().includes(query.toLowerCase()),
        ),
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=DM+Sans:wght@400;500;600&display=swap');

        .home-hero {
          position: relative;
          text-align: center;
          padding: 6rem 0 4rem;
          margin-bottom: 4rem;
          overflow: hidden;
        }
        .home-hero::before {
          content: '';
          position: absolute;
          top: 0; left: 50%; transform: translateX(-50%);
          width: 600px; height: 300px;
          background: radial-gradient(ellipse at 50% 0%, rgba(230,57,70,0.08) 0%, transparent 70%);
          pointer-events: none;
        }
        .home-hero::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent);
        }

        .hero-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(230,57,70,0.08);
          border: 1px solid rgba(230,57,70,0.18);
          border-radius: 3px;
          padding: 5px 14px;
          margin-bottom: 1.5rem;
          font-family: 'DM Sans', sans-serif;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #e63946;
        }
        .hero-eyebrow::before {
          content: '';
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #e63946;
          animation: pulse-dot 2s infinite;
        }
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.7); }
        }

        .hero-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(42px, 7vw, 68px);
          font-weight: 700;
          color: #f1f0f5;
          margin: 0 0 0.5rem;
          line-height: 1.05;
          letter-spacing: -1px;
        }

        .hero-subtitle {
          font-family: 'DM Sans', sans-serif;
          color: #4b5563;
          font-size: 16px;
          margin: 1rem 0 2.5rem;
          letter-spacing: 0.02em;
        }

        .section-header {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 1.75rem;
        }

        .section-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 26px;
          color: #f1f0f5;
          margin: 0;
          font-weight: 600;
          letter-spacing: -0.3px;
        }

        .section-badge {
          background: rgba(230,57,70,0.1);
          border: 1px solid rgba(230,57,70,0.2);
          color: #e63946;
          font-size: 10px;
          font-weight: 700;
          font-family: 'DM Sans', sans-serif;
          padding: 3px 10px;
          border-radius: 3px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        .section-count {
          font-family: 'DM Sans', sans-serif;
          color: #374151;
          font-size: 14px;
          font-weight: 400;
          margin-left: auto;
        }

        .error-banner {
          background: rgba(230,57,70,0.05);
          border: 1px solid rgba(230,57,70,0.2);
          border-left: 3px solid #e63946;
          border-radius: 4px;
          padding: 12px 16px;
          margin-bottom: 2rem;
          color: #fca5a5;
          font-size: 13px;
          font-family: 'DM Sans', sans-serif;
        }

        .empty-state {
          padding: 3rem 0;
          color: #374151;
          font-size: 15px;
          font-family: 'DM Sans', sans-serif;
          text-align: center;
        }

        .movie-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(155px, 1fr));
          gap: 20px;
        }

        .skeleton-card {
          aspect-ratio: 2/3;
          background: linear-gradient(135deg, #0d0d14 0%, #12121e 50%, #0d0d14 100%);
          border-radius: 8px;
          border: 1px solid rgba(255,255,255,0.04);
          animation: skeleton-pulse 1.8s ease-in-out infinite;
        }
        @keyframes skeleton-pulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }

        .section-divider {
          width: 40px;
          height: 2px;
          background: #e63946;
          border-radius: 2px;
        }
      `}</style>

      <div
        style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem 5rem" }}
      >
        {/* Hero */}
        <div className="home-hero">
          <div className="hero-eyebrow">AI-Powered Recommendations</div>
          <h1 className="hero-title">
            Find Your Next
            <br />
            <em style={{ color: "#e63946", fontStyle: "italic" }}>
              Favourite Film
            </em>
          </h1>
          <p className="hero-subtitle">
            Discover cinema tailored to your taste
          </p>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <SearchBar onSearch={handleSearch} loading={loading} />
          </div>
        </div>

        {/* Error */}
        {error && <div className="error-banner">⚠ {error}</div>}

        {/* Search Results */}
        {searched && (
          <section style={{ marginBottom: "4rem" }}>
            <div className="section-header">
              <div className="section-divider" />
              <h2 className="section-title">Results</h2>
              {!loading && (
                <span className="section-count">
                  {movies.length} films found
                </span>
              )}
            </div>
            {loading ? (
              <div className="movie-grid">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="skeleton-card" />
                ))}
              </div>
            ) : movies.length === 0 ? (
              <p className="empty-state">
                No films found — try a different title.
              </p>
            ) : (
              <div className="movie-grid">
                {movies.map((movie, i) => (
                  <MovieCard key={movie._id || movie.id || i} movie={movie} />
                ))}
              </div>
            )}
          </section>
        )}

        {/* Popular */}
        {!searched && (
          <section>
            <div className="section-header">
              <div className="section-divider" />
              <h2 className="section-title">Popular Now</h2>
              <span className="section-badge">Top Picks</span>
            </div>
            <div className="movie-grid">
              {popular.map((movie, i) => (
                <MovieCard key={movie._id || movie.id || i} movie={movie} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
