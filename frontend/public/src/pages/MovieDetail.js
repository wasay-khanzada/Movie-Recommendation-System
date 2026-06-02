import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import MovieCard from '../components/MovieCard';
import { getMovieById, getRecommendations, addToWatchlist, toggleFavorite } from '../services/api';

const FALLBACK_POSTER = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="600" viewBox="0 0 400 600"><rect width="400" height="600" fill="#16161d"/><text x="200" y="290" text-anchor="middle" fill="#e63946" font-size="48" font-family="sans-serif">🎬</text><text x="200" y="340" text-anchor="middle" fill="#60607a" font-size="14" font-family="sans-serif">No Poster</text></svg>`)}`;

function normalizeGenres(raw) {
  if (!raw) return [];
  if (typeof raw === 'string') return raw.split(/[|,]/).map(s => s.trim()).filter(Boolean);
  if (Array.isArray(raw)) return raw;
  return [];
}
function extractArray(data) {
  if (Array.isArray(data)) return data;
  if (data?.recommendations) return data.recommendations;
  if (data?.movies) return data.movies;
  if (data?.results) return data.results;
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
  const [error, setError] = useState('');

  useEffect(() => { window.scrollTo(0, 0); loadMovie(); }, [id]);

  const loadMovie = async () => {
    setLoading(true); setError('');
    try {
      const res = await getMovieById(id);
      const data = res.data?.movie || res.data || null;
      setMovie(data);
      if (data) loadRecs(data.title);
    } catch { setError('Could not load movie details.'); }
    finally { setLoading(false); }
  };

  const loadRecs = async (title) => {
    setRecLoading(true);
    try {
      const res = await getRecommendations(title);
      setRecommendations(extractArray(res.data));
    } catch { setRecommendations([]); }
    finally { setRecLoading(false); }
  };

  const handleWatchlist = async () => {
    try { await addToWatchlist(id); } catch {}
    setInWatchlist(true);
  };
  const handleFavorite = async () => {
    try { await toggleFavorite(id); } catch {}
    setIsFav(p => !p);
  };

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '70vh' }}>
      <div className="spinner" />
    </div>
  );

  if (error || !movie) return (
    <div style={{ maxWidth: 1300, margin: '5rem auto', padding: '0 2rem', textAlign: 'center' }}>
      <p style={{ color: '#e63946', fontSize: 18, marginBottom: 20 }}>{error || 'Movie not found.'}</p>
      <button onClick={() => navigate('/')} style={{ background: '#e63946', color: '#fff', border: 'none', padding: '11px 28px', borderRadius: 10, cursor: 'pointer', fontWeight: 700, fontFamily: 'Outfit, sans-serif' }}>
        ← Back to Home
      </button>
    </div>
  );

  const poster = movie.poster_path ? `https://image.tmdb.org/t/p/w400${movie.poster_path}` : movie.poster || FALLBACK_POSTER;
  const backdrop = movie.backdrop || null;
  const rating = movie.tmdb_rating || movie.vote_average || movie.rating || 0;
  const year = movie.release_date?.substring(0, 4) || movie.year || '';
  const genres = normalizeGenres(movie.genres);
  const overview = movie.overview || movie.description || 'No description available.';
  const runtime = movie.runtime ? `${movie.runtime} min` : '';
  const director = movie.director || null;
  const cast = Array.isArray(movie.cast) ? movie.cast : [];
  const tagline = movie.tagline || '';
  const voteCount = movie.vote_count || null;

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0d' }}>
      {/* Backdrop */}
      {backdrop && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
          <img src={backdrop} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.06, filter: 'blur(3px)' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(10,10,13,0.6), #0a0a0d)' }} />
        </div>
      )}

      <div style={{ maxWidth: 1300, margin: '0 auto', padding: '2rem 2rem 5rem', position: 'relative', zIndex: 1 }}>
        {/* Back */}
        <button onClick={() => navigate(-1)} style={{
          display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: '2rem',
          background: 'rgba(22,22,29,0.7)', border: '1px solid rgba(37,37,48,0.7)',
          color: '#a0a0b0', padding: '9px 18px', borderRadius: 10, cursor: 'pointer',
          fontSize: 14, fontFamily: 'Outfit, sans-serif', transition: 'all 0.2s',
          backdropFilter: 'blur(8px)',
        }}
          onMouseEnter={e => { e.currentTarget.style.color = '#f0eff5'; e.currentTarget.style.borderColor = 'rgba(37,37,48,1)'; }}
          onMouseLeave={e => { e.currentTarget.style.color = '#a0a0b0'; e.currentTarget.style.borderColor = 'rgba(37,37,48,0.7)'; }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15 18 9 12 15 6"/></svg>
          Back
        </button>

        {/* Hero Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,280px) 1fr', gap: '2.5rem', marginBottom: '4rem' }}>
          {/* Poster */}
          <div>
            <div style={{ borderRadius: 16, overflow: 'hidden', boxShadow: '0 30px 60px rgba(0,0,0,0.5)', border: '1px solid rgba(37,37,48,0.5)' }}>
              <img src={poster} alt={movie.title} style={{ width: '100%', display: 'block' }}
                onError={e => { e.target.src = FALLBACK_POSTER; }} />
            </div>
            {/* Action Buttons below poster on desktop-like layout */}
            <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
              <button onClick={handleWatchlist} style={{
                flex: 1, padding: '12px', borderRadius: 12, border: 'none', cursor: 'pointer',
                background: inWatchlist ? 'rgba(21,128,61,0.15)' : 'rgba(230,57,70,0.15)',
                color: inWatchlist ? '#4ade80' : '#e63946',
                fontWeight: 700, fontSize: 13, fontFamily: 'Outfit, sans-serif',
                border: `1px solid ${inWatchlist ? 'rgba(74,222,128,0.3)' : 'rgba(230,57,70,0.3)'}`,
                transition: 'all 0.2s', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
              }}>
                {inWatchlist
                  ? <><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>Saved</>
                  : <><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>Watchlist</>
                }
              </button>
              <button onClick={handleFavorite} style={{
                width: 48, height: 48, borderRadius: 12, border: `1px solid ${isFav ? 'rgba(245,197,24,0.4)' : 'rgba(37,37,48,0.7)'}`,
                background: isFav ? 'rgba(245,197,24,0.1)' : 'rgba(22,22,29,0.7)',
                color: isFav ? '#f5c518' : '#60607a', cursor: 'pointer', fontSize: 20, transition: 'all 0.2s',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {isFav ? '★' : '☆'}
              </button>
            </div>
          </div>

          {/* Details */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {tagline && (
              <p style={{ color: '#e63946', fontStyle: 'italic', fontSize: 14, marginBottom: 8, opacity: 0.8 }}>{tagline}</p>
            )}
            <h1 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 'clamp(36px, 5vw, 58px)', color: '#f0eff5', letterSpacing: 2, lineHeight: 1.0, marginBottom: 16 }}>
              {movie.title}
            </h1>

            {/* Meta */}
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center', marginBottom: 20 }}>
              {year && <MetaBadge>{year}</MetaBadge>}
              {runtime && <MetaBadge>{runtime}</MetaBadge>}
              {rating > 0 && (
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  background: 'rgba(245,197,24,0.08)', border: '1px solid rgba(245,197,24,0.25)',
                  padding: '5px 12px', borderRadius: 8,
                }}>
                  <span style={{ color: '#f5c518' }}>★</span>
                  <span style={{ color: '#f0eff5', fontWeight: 700, fontSize: 15 }}>{Number(rating).toFixed(1)}</span>
                  <span style={{ color: '#60607a', fontSize: 13 }}>/10</span>
                  {voteCount && <span style={{ color: '#60607a', fontSize: 12 }}>({voteCount.toLocaleString()})</span>}
                </div>
              )}
            </div>

            {/* Genres */}
            {genres.length > 0 && (
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 22 }}>
                {genres.map((g, i) => (
                  <span key={i} style={{
                    background: 'rgba(22,22,29,0.8)', border: '1px solid rgba(37,37,48,0.8)',
                    color: '#a0a0b0', padding: '4px 14px', borderRadius: 20, fontSize: 13,
                    fontWeight: 500,
                  }}>
                    {typeof g === 'object' ? g.name : g}
                  </span>
                ))}
              </div>
            )}

            {/* Overview */}
            <p style={{ color: '#c0c0d0', fontSize: 16, lineHeight: 1.8, marginBottom: 22, maxWidth: 640 }}>{overview}</p>

            {director && (
              <InfoRow label="Director" value={director} />
            )}
            {cast.length > 0 && (
              <InfoRow label="Cast" value={cast.slice(0, 6).map(a => typeof a === 'object' ? a.name : a).join(', ')} />
            )}

            {/* User Rating */}
            <div style={{ marginTop: 24 }}>
              <p style={{ color: '#60607a', fontSize: 12, textTransform: 'uppercase', letterSpacing: 1, fontWeight: 600, marginBottom: 10 }}>Rate This Movie</p>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {[1,2,3,4,5,6,7,8,9,10].map(n => (
                  <button key={n} onClick={() => setUserRating(n)} style={{
                    width: 36, height: 36, borderRadius: 8,
                    border: `1px solid ${userRating >= n ? '#e63946' : 'rgba(37,37,48,0.8)'}`,
                    background: userRating >= n ? 'rgba(230,57,70,0.15)' : 'rgba(16,16,20,0.6)',
                    color: userRating >= n ? '#e63946' : '#60607a',
                    cursor: 'pointer', fontWeight: 700, fontSize: 13, transition: 'all 0.15s',
                    fontFamily: 'Outfit, sans-serif',
                  }}>
                    {n}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── AI Recommendations ── */}
        <section>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 24 }}>
            <h2 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 28, color: '#f0eff5', margin: 0, letterSpacing: 1.5 }}>
              MORE LIKE THIS
            </h2>
            <span style={{
              background: 'rgba(230,57,70,0.1)', border: '1px solid rgba(230,57,70,0.3)',
              color: '#e63946', fontSize: 11, fontWeight: 700, padding: '3px 10px',
              borderRadius: 20, letterSpacing: 1, textTransform: 'uppercase',
            }}>ML Powered</span>
          </div>
          <p style={{ color: '#60607a', fontSize: 14, marginBottom: 24 }}>
            Because you watched <strong style={{ color: '#a0a0b0' }}>{movie.title}</strong>
          </p>

          {recLoading ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: 20 }}>
              {[...Array(6)].map((_, i) => (
                <div key={i}>
                  <div className="skeleton" style={{ aspectRatio: '2/3', borderRadius: 14 }} />
                  <div className="skeleton" style={{ height: 13, marginTop: 10, borderRadius: 6, width: '75%' }} />
                </div>
              ))}
            </div>
          ) : recommendations.length === 0 ? (
            <div style={{
              background: 'rgba(17,17,22,0.6)', border: '1px solid rgba(37,37,48,0.6)',
              borderRadius: 14, padding: '3rem', textAlign: 'center',
            }}>
              <div style={{ fontSize: 40, marginBottom: 12, opacity: 0.3 }}>🤖</div>
              <p style={{ color: '#60607a', margin: 0 }}>Recommendations will appear once the ML engine processes this movie.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: 20 }}>
              {recommendations.map((rec, i) => (
                <div key={rec._id || rec.id || i} style={{ animation: `fadeUp 0.3s ease ${i * 0.04}s both` }}>
                  <MovieCard movie={rec} />
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function MetaBadge({ children }) {
  return (
    <span style={{
      background: 'rgba(22,22,29,0.8)', border: '1px solid rgba(37,37,48,0.8)',
      color: '#a0a0b0', padding: '4px 12px', borderRadius: 8, fontSize: 13,
    }}>{children}</span>
  );
}
function InfoRow({ label, value }) {
  return (
    <p style={{ color: '#a0a0b0', fontSize: 14, marginBottom: 10 }}>
      <span style={{ color: '#f0eff5', fontWeight: 600, marginRight: 8 }}>{label}:</span>
      {value}
    </p>
  );
}
