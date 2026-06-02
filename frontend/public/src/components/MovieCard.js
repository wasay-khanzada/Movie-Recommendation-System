import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { addToWatchlist } from '../services/api';

const TMDB_KEY = process.env.REACT_APP_TMDB_KEY;
const posterCache = {};

const FALLBACK = `data:image/svg+xml,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="450" viewBox="0 0 300 450">
  <rect width="300" height="450" fill="#16161d"/>
  <rect x="115" y="165" width="70" height="55" rx="5" fill="none" stroke="#e63946" stroke-width="1.5"/>
  <circle cx="150" cy="192" r="12" fill="#e63946" opacity="0.7"/>
  <text x="150" y="250" text-anchor="middle" fill="#60607a" font-size="13" font-family="sans-serif">No Poster</text>
</svg>`)}`;

async function fetchTmdbPoster(title, year) {
  const key = `${title}-${year}`;
  if (posterCache[key] !== undefined) return posterCache[key];
  if (!TMDB_KEY) { posterCache[key] = null; return null; }
  try {
    const q = encodeURIComponent(title);
    const res = await fetch(`https://api.themoviedb.org/3/search/movie?api_key=${TMDB_KEY}&query=${q}${year ? `&year=${year}` : ''}&page=1`);
    const data = await res.json();
    const path = data.results?.[0]?.poster_path || null;
    posterCache[key] = path ? `https://image.tmdb.org/t/p/w300${path}` : null;
    return posterCache[key];
  } catch { posterCache[key] = null; return null; }
}

export default function MovieCard({ movie, showAddWatchlist = true }) {
  const navigate = useNavigate();
  const [added, setAdded] = useState(false);
  const [hover, setHover] = useState(false);
  const [poster, setPoster] = useState(null);

  const title = movie.title || movie.name || 'Unknown';
  const rating = movie.avg_rating || movie.vote_average || movie.rating || 0;
  const year = movie.year || movie.release_date?.substring(0, 4) || '';
  const genreStr = movie.genres || '';
  const genreList = typeof genreStr === 'string' ? genreStr.split('|') : Array.isArray(genreStr) ? genreStr : [];
  const id = movie.movieId || movie._id || movie.id;

  useEffect(() => {
    if (movie.poster_path) { setPoster(`https://image.tmdb.org/t/p/w300${movie.poster_path}`); return; }
    if (movie.poster) { setPoster(movie.poster); return; }
    fetchTmdbPoster(title, year).then(setPoster);
  }, [title, year, movie.poster_path, movie.poster]);

  const handleWatchlist = async (e) => {
    e.stopPropagation();
    try { await addToWatchlist(id); } catch {}
    setAdded(true);
  };

  const ratingNum = Number(rating);

  return (
    <div
      onClick={() => navigate(`/movie/${id}`)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: 'relative', cursor: 'pointer', borderRadius: 14, overflow: 'hidden',
        background: '#16161d',
        border: `1px solid ${hover ? 'rgba(230,57,70,0.4)' : 'rgba(37,37,48,0.6)'}`,
        transform: hover ? 'translateY(-6px) scale(1.02)' : 'translateY(0) scale(1)',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        boxShadow: hover ? '0 20px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(230,57,70,0.2)' : '0 2px 8px rgba(0,0,0,0.3)',
      }}
    >
      {/* Poster */}
      <div style={{ position: 'relative', aspectRatio: '2/3', overflow: 'hidden', background: '#0f0f14' }}>
        <img
          src={poster || FALLBACK} alt={title}
          style={{
            width: '100%', height: '100%', objectFit: 'cover',
            transform: hover ? 'scale(1.08)' : 'scale(1)',
            transition: 'transform 0.5s ease',
          }}
          onError={e => { e.target.onerror = null; e.target.src = FALLBACK; }}
        />

        {/* Gradient overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(10,10,13,0.98) 0%, rgba(10,10,13,0.3) 50%, transparent 100%)',
          opacity: hover ? 1 : 0.4, transition: 'opacity 0.3s',
        }}/>

        {/* Rating badge */}
        {ratingNum > 0 && (
          <div style={{
            position: 'absolute', top: 10, right: 10,
            background: 'rgba(10,10,13,0.88)', borderRadius: 8, padding: '4px 9px',
            display: 'flex', alignItems: 'center', gap: 4,
            border: '1px solid rgba(245,197,24,0.25)', backdropFilter: 'blur(8px)',
          }}>
            <span style={{ color: '#f5c518', fontSize: 11 }}>★</span>
            <span style={{ color: '#f0eff5', fontSize: 12, fontWeight: 700 }}>{ratingNum.toFixed(1)}</span>
          </div>
        )}

        {/* Watchlist button on hover */}
        {showAddWatchlist && hover && (
          <div style={{
            position: 'absolute', bottom: 12, left: 12, right: 12,
            animation: 'fadeUp 0.2s ease',
          }}>
            <button onClick={handleWatchlist} style={{
              width: '100%', padding: '9px', borderRadius: 9, border: 'none',
              background: added ? 'rgba(21,128,61,0.9)' : 'rgba(230,57,70,0.9)',
              color: '#fff', fontWeight: 700, fontSize: 13, cursor: 'pointer',
              backdropFilter: 'blur(8px)', fontFamily: 'Outfit, sans-serif',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            }}>
              {added ? (
                <><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg> Added</>
              ) : (
                <><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> Watchlist</>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Info */}
      <div style={{ padding: '10px 12px 13px' }}>
        <p style={{ color: '#f0eff5', fontWeight: 600, fontSize: 13.5, margin: '0 0 4px', lineHeight: 1.3, fontFamily: 'Outfit, sans-serif' }}
          title={title}>
          {title.length > 24 ? title.substring(0, 24) + '…' : title}
        </p>
        <p style={{ color: '#60607a', fontSize: 12, margin: 0 }}>
          {year}{genreList.length > 0 && <span style={{ color: '#3a3a4a' }}> · </span>}
          {genreList.length > 0 && <span style={{ color: '#80809a' }}>{typeof genreList[0] === 'object' ? genreList[0].name : genreList[0]}</span>}
        </p>
      </div>
    </div>
  );
}
