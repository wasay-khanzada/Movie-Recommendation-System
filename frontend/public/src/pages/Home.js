import React, { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import MovieCard from '../components/MovieCard';
import { searchMovies, getPopularMovies } from '../services/api';

const DEMO_MOVIES = [
  { id: '1', title: 'Interstellar', year: '2014', rating: 8.6, genres: ['Sci-Fi'], poster: 'https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg' },
  { id: '2', title: 'Inception', year: '2010', rating: 8.8, genres: ['Sci-Fi'], poster: 'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg' },
  { id: '3', title: 'The Dark Knight', year: '2008', rating: 9.0, genres: ['Action'], poster: 'https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg' },
  { id: '4', title: 'The Matrix', year: '1999', rating: 8.7, genres: ['Sci-Fi'], poster: null },
  { id: '5', title: 'Avengers: Endgame', year: '2019', rating: 8.4, genres: ['Action'], poster: 'https://m.media-amazon.com/images/M/MV5BMTc5MDE2ODcwNV5BMl5BanBnXkFtZTgwMzI2NzQ2NzM@._V1_SX300.jpg' },
  { id: '6', title: 'WALL·E', year: '2008', rating: 8.4, genres: ['Animation'], poster: 'https://m.media-amazon.com/images/M/MV5BMjExMTg5OTU0NF5BMl5BanBnXkFtZTcwMjMxMzMzMw@@._V1_SX300.jpg' },
  { id: '7', title: 'Fight Club', year: '1999', rating: 8.8, genres: ['Drama'], poster: 'https://m.media-amazon.com/images/M/MV5BNDIzNDU0YzEtYzE5Ni00ZjlkLTk5ZjgtNjM3NWE4YzA3Nzk3XkEyXkFqcGdeQXVyMjUzOTY1NTc@._V1_SX300.jpg' },
  { id: '8', title: 'Forrest Gump', year: '1994', rating: 8.8, genres: ['Drama'], poster: 'https://m.media-amazon.com/images/M/MV5BNWIwODRlZTUtY2U3ZS00Yzg1LWJhNzYtMmZiYmEyNmU1NjMzXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg' },
];

function extractMoviesArray(data) {
  if (Array.isArray(data)) return data;
  if (data?.movies) return data.movies;
  if (data?.results) return data.results;
  if (data?.data) return data.data;
  return [];
}

const GENRES = ['All', 'Action', 'Sci-Fi', 'Drama', 'Comedy', 'Thriller', 'Animation', 'Horror'];

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [popular, setPopular] = useState(DEMO_MOVIES);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState('');
  const [activeGenre, setActiveGenre] = useState('All');

  useEffect(() => {
    getPopularMovies()
      .then(res => { const arr = extractMoviesArray(res.data); setPopular(arr.length > 0 ? arr : DEMO_MOVIES); })
      .catch(() => setPopular(DEMO_MOVIES));
  }, []);

  const handleSearch = async (query) => {
    setLoading(true); setError(''); setSearched(true);
    try {
      const res = await searchMovies(query);
      setMovies(extractMoviesArray(res.data));
    } catch {
      setError('Search failed. Showing demo results.');
      setMovies(DEMO_MOVIES.filter(m => m.title.toLowerCase().includes(query.toLowerCase())));
    } finally { setLoading(false); }
  };

  const displayMovies = searched ? movies : popular;

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0d' }}>

      {/* ── Hero Section ── */}
      <div style={{
        position: 'relative', overflow: 'hidden',
        padding: '80px 0 70px',
        background: 'linear-gradient(180deg, rgba(10,10,13,0) 0%, #0a0a0d 100%)',
      }}>
        {/* Animated background blobs */}
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
          <div style={{
            position: 'absolute', top: '-20%', left: '30%', width: 600, height: 600,
            background: 'radial-gradient(circle, rgba(230,57,70,0.07) 0%, transparent 70%)',
            borderRadius: '50%', animation: 'none',
          }}/>
          <div style={{
            position: 'absolute', top: '10%', right: '20%', width: 400, height: 400,
            background: 'radial-gradient(circle, rgba(99,102,241,0.05) 0%, transparent 70%)',
            borderRadius: '50%',
          }}/>
          {/* Film strip decoration */}
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: 4,
            background: 'repeating-linear-gradient(90deg, transparent 0px, transparent 20px, rgba(230,57,70,0.3) 20px, rgba(230,57,70,0.3) 24px)',
          }}/>
        </div>

        <div style={{ maxWidth: 1300, margin: '0 auto', padding: '0 2rem', textAlign: 'center', position: 'relative' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(230,57,70,0.1)', border: '1px solid rgba(230,57,70,0.25)',
            borderRadius: 30, padding: '5px 16px', marginBottom: 24,
          }}>
            <span style={{ color: '#e63946', fontSize: 12 }}>●</span>
            <span style={{ color: '#e63946', fontSize: 12, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase' }}>AI-Powered Recommendations</span>
          </div>

          <h1 style={{
            fontFamily: 'Bebas Neue, sans-serif', fontSize: 'clamp(52px, 8vw, 90px)',
            color: '#f0eff5', letterSpacing: 3, lineHeight: 1.0, marginBottom: 16,
          }}>
            YOUR NEXT FAVOURITE
            <br/>
            <span style={{
              color: 'transparent',
              background: 'linear-gradient(135deg, #e63946 0%, #ff6b6b 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>FILM AWAITS</span>
          </h1>

          <p style={{
            color: '#a0a0b0', fontSize: 17, maxWidth: 480, margin: '0 auto 36px',
            fontWeight: 400, lineHeight: 1.7,
          }}>
            Discover movies tailored to your taste using machine learning
          </p>

          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <SearchBar onSearch={handleSearch} loading={loading} />
          </div>

          {/* Stats row */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 40, marginTop: 40 }}>
            {[['10K+', 'Movies'], ['ML', 'Powered'], ['Live', 'Recommendations']].map(([num, label]) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 24, color: '#e63946', letterSpacing: 1 }}>{num}</div>
                <div style={{ fontSize: 11, color: '#60607a', textTransform: 'uppercase', letterSpacing: 1 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Main Content ── */}
      <div style={{ maxWidth: 1300, margin: '0 auto', padding: '0 2rem 5rem' }}>

        {/* Error */}
        {error && (
          <div style={{
            background: 'rgba(230,57,70,0.08)', border: '1px solid rgba(230,57,70,0.3)',
            borderRadius: 10, padding: '12px 18px', marginBottom: 28,
            color: '#fca5a5', fontSize: 14, display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            {error}
          </div>
        )}

        {/* Genre Filter Pills */}
        {!searched && (
          <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4, marginBottom: 28 }}>
            {GENRES.map(g => (
              <button key={g} onClick={() => setActiveGenre(g)} style={{
                padding: '7px 18px', borderRadius: 30, fontSize: 13, fontWeight: 500,
                border: `1px solid ${activeGenre === g ? '#e63946' : 'rgba(37,37,48,0.7)'}`,
                background: activeGenre === g ? 'rgba(230,57,70,0.15)' : 'rgba(22,22,29,0.6)',
                color: activeGenre === g ? '#e63946' : '#a0a0b0',
                cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 0.2s',
                fontFamily: 'Outfit, sans-serif',
              }}>
                {g}
              </button>
            ))}
          </div>
        )}

        {/* Section Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <h2 style={{
              fontFamily: 'Bebas Neue, sans-serif', fontSize: 28,
              color: '#f0eff5', margin: 0, letterSpacing: 1.5,
            }}>
              {searched ? 'SEARCH RESULTS' : 'TRENDING NOW'}
            </h2>
            <span style={{
              background: 'rgba(230,57,70,0.12)', border: '1px solid rgba(230,57,70,0.3)',
              color: '#e63946', fontSize: 11, fontWeight: 700, padding: '3px 10px',
              borderRadius: 20, letterSpacing: 1, textTransform: 'uppercase',
            }}>
              {searched ? `${movies.length} Found` : 'Hot'}
            </span>
          </div>
        </div>

        {/* Movies Grid */}
        {loading ? (
          <SkeletonGrid />
        ) : displayMovies.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '5rem 0' }}>
            <div style={{ fontSize: 56, marginBottom: 16, opacity: 0.3 }}>🎬</div>
            <p style={{ color: '#60607a', fontSize: 16 }}>No movies found. Try a different title.</p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))',
            gap: 20,
          }}>
            {displayMovies
              .filter(m => activeGenre === 'All' || !searched)
              .map((movie, i) => (
                <div key={movie._id || movie.id || i} style={{ animation: `fadeUp 0.3s ease ${i * 0.04}s both` }}>
                  <MovieCard movie={movie} />
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}

function SkeletonGrid() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: 20 }}>
      {[...Array(8)].map((_, i) => (
        <div key={i}>
          <div className="skeleton" style={{ aspectRatio: '2/3', borderRadius: 14 }} />
          <div className="skeleton" style={{ height: 14, marginTop: 10, borderRadius: 6, width: '80%' }} />
          <div className="skeleton" style={{ height: 11, marginTop: 6, borderRadius: 6, width: '50%' }} />
        </div>
      ))}
    </div>
  );
}
