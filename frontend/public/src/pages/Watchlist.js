import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MovieCard from '../components/MovieCard';
import { getWatchlist, removeFromWatchlist } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Watchlist() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    loadWatchlist();
  }, [user]);

  const loadWatchlist = async () => {
    try {
      const res = await getWatchlist();
      setWatchlist(res.data.movies || res.data || []);
    } catch { setWatchlist([]); }
    finally { setLoading(false); }
  };

  const handleRemove = async (movieId) => {
    try { await removeFromWatchlist(movieId); } catch {}
    setWatchlist(prev => prev.filter(m => (m._id || m.id) !== movieId));
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0d' }}>
      {/* Header */}
      <div style={{
        borderBottom: '1px solid rgba(37,37,48,0.5)',
        background: 'rgba(17,17,22,0.5)', backdropFilter: 'blur(8px)',
      }}>
        <div style={{ maxWidth: 1300, margin: '0 auto', padding: '2rem 2rem 1.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <h1 style={{
                fontFamily: 'Bebas Neue, sans-serif', fontSize: 40,
                color: '#f0eff5', letterSpacing: 2, margin: '0 0 6px',
              }}>MY WATCHLIST</h1>
              <p style={{ color: '#60607a', fontSize: 14, margin: 0 }}>
                {loading ? 'Loading...' : `${watchlist.length} ${watchlist.length === 1 ? 'movie' : 'movies'} saved`}
              </p>
            </div>
            {!loading && watchlist.length > 0 && (
              <div style={{
                display: 'flex', alignItems: 'center', gap: 8,
                background: 'rgba(230,57,70,0.1)', border: '1px solid rgba(230,57,70,0.25)',
                borderRadius: 10, padding: '8px 16px',
              }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#e63946" strokeWidth="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
                <span style={{ color: '#e63946', fontSize: 13, fontWeight: 600 }}>{watchlist.length} Saved</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 1300, margin: '0 auto', padding: '2.5rem 2rem 5rem' }}>
        {loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: 20 }}>
            {[...Array(6)].map((_, i) => (
              <div key={i}>
                <div className="skeleton" style={{ aspectRatio: '2/3', borderRadius: 14 }} />
                <div className="skeleton" style={{ height: 13, marginTop: 10, borderRadius: 6, width: '75%' }} />
              </div>
            ))}
          </div>
        ) : watchlist.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '6rem 0' }}>
            <div style={{
              width: 100, height: 100, borderRadius: '50%',
              background: 'rgba(230,57,70,0.08)', border: '1px solid rgba(230,57,70,0.15)',
              margin: '0 auto 24px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#e63946" strokeWidth="1.5" opacity="0.6">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
              </svg>
            </div>
            <h2 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 28, color: '#f0eff5', letterSpacing: 2, marginBottom: 10 }}>
              YOUR WATCHLIST IS EMPTY
            </h2>
            <p style={{ color: '#60607a', marginBottom: '2rem', fontSize: 15 }}>
              Browse movies and add them to your watchlist
            </p>
            <button onClick={() => navigate('/')} style={{
              background: 'linear-gradient(135deg, #e63946, #c1121f)', color: '#fff', border: 'none',
              padding: '13px 32px', borderRadius: 12, fontWeight: 700, fontSize: 15, cursor: 'pointer',
              fontFamily: 'Outfit, sans-serif', boxShadow: '0 6px 20px rgba(230,57,70,0.35)',
              transition: 'all 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
              Discover Movies
            </button>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: 20 }}>
            {watchlist.map((movie, i) => (
              <div key={movie._id || movie.id || i} style={{ position: 'relative', animation: `fadeUp 0.3s ease ${i * 0.04}s both` }}>
                <MovieCard movie={movie} showAddWatchlist={false} />
                <button
                  onClick={() => handleRemove(movie._id || movie.id)}
                  title="Remove from watchlist"
                  style={{
                    position: 'absolute', top: 10, left: 10,
                    width: 30, height: 30, borderRadius: 8,
                    background: 'rgba(10,10,13,0.85)', border: '1px solid rgba(230,57,70,0.4)',
                    color: '#e63946', cursor: 'pointer', fontWeight: 700, fontSize: 16,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    backdropFilter: 'blur(8px)', transition: 'all 0.2s', zIndex: 2,
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(230,57,70,0.9)'; e.currentTarget.style.color = '#fff'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(10,10,13,0.85)'; e.currentTarget.style.color = '#e63946'; }}>
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
