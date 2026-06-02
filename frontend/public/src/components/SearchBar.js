import React, { useState } from 'react';

export default function SearchBar({ onSearch, loading }) {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) onSearch(query.trim());
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 10, width: '100%', maxWidth: 640 }}>
      <div style={{
        flex: 1, position: 'relative',
        transition: 'all 0.3s',
      }}>
        <svg style={{
          position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)',
          color: focused ? '#e63946' : '#60607a', transition: 'color 0.2s',
          pointerEvents: 'none',
        }} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
        </svg>
        <input
          type="text" value={query}
          onChange={e => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Search movies, TV shows..."
          style={{
            width: '100%', padding: '14px 16px 14px 48px',
            background: focused ? 'rgba(22,22,29,0.95)' : 'rgba(22,22,29,0.7)',
            border: `1.5px solid ${focused ? '#e63946' : 'rgba(37,37,48,0.8)'}`,
            borderRadius: 12, color: '#f0eff5', fontSize: 15,
            outline: 'none', transition: 'all 0.25s',
            boxShadow: focused ? '0 0 0 3px rgba(230,57,70,0.1)' : 'none',
            fontFamily: 'Outfit, sans-serif',
          }}
        />
      </div>
      <button type="submit" disabled={loading || !query.trim()} style={{
        padding: '14px 28px', borderRadius: 12,
        background: loading || !query.trim() ? 'rgba(37,37,48,0.6)' : '#e63946',
        color: loading || !query.trim() ? '#60607a' : '#fff',
        border: 'none', fontWeight: 700, fontSize: 14, fontFamily: 'Outfit, sans-serif',
        cursor: loading || !query.trim() ? 'not-allowed' : 'pointer',
        transition: 'all 0.2s', whiteSpace: 'nowrap',
        boxShadow: !loading && query.trim() ? '0 4px 14px rgba(230,57,70,0.35)' : 'none',
      }}>
        {loading ? (
          <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 14, height: 14, border: '2px solid #60607a', borderTopColor: '#a0a0b0', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.7s linear infinite' }}/>
            Searching
          </span>
        ) : 'Search'}
      </button>
    </form>
  );
}
