import React, { useState, useRef } from "react";

export default function SearchBar({ onSearch, loading }) {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) onSearch(query.trim());
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&display=swap');

        .search-wrapper {
          display: flex;
          gap: 0;
          width: 100%;
          max-width: 620px;
          position: relative;
          border-radius: 6px;
          transition: box-shadow 0.3s ease;
        }
        .search-wrapper.focused {
          box-shadow: 0 0 0 1px rgba(230,57,70,0.4), 0 8px 32px rgba(230,57,70,0.1);
        }

        .search-input-wrap {
          flex: 1;
          position: relative;
          background: rgba(18,18,26,0.9);
          border: 1px solid rgba(255,255,255,0.07);
          border-right: none;
          border-radius: 6px 0 0 6px;
          transition: border-color 0.25s;
          overflow: hidden;
        }
        .search-input-wrap.focused {
          border-color: rgba(230,57,70,0.5);
        }

        .search-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          color: rgba(107,114,128,0.8);
          display: flex;
          align-items: center;
          pointer-events: none;
          transition: color 0.25s;
        }
        .focused .search-icon { color: rgba(230,57,70,0.7); }

        .search-input {
          width: 100%;
          padding: 14px 16px 14px 46px;
          background: transparent;
          border: none;
          color: #f1f0f5;
          font-size: 15px;
          font-family: 'DM Sans', sans-serif;
          font-weight: 400;
          outline: none;
          letter-spacing: 0.01em;
          box-sizing: border-box;
        }
        .search-input::placeholder {
          color: rgba(107,114,128,0.6);
          font-style: italic;
          font-size: 14px;
        }

        .search-btn {
          padding: 0 26px;
          background: #e63946;
          border: 1px solid #e63946;
          border-left: none;
          color: #fff;
          font-family: 'DM Sans', sans-serif;
          font-weight: 600;
          font-size: 13px;
          letter-spacing: 0.07em;
          text-transform: uppercase;
          cursor: pointer;
          border-radius: 0 6px 6px 0;
          transition: background 0.2s, transform 0.15s;
          white-space: nowrap;
          position: relative;
          overflow: hidden;
        }
        .search-btn:not(:disabled):hover {
          background: #c0303b;
        }
        .search-btn:not(:disabled):active {
          transform: scale(0.98);
        }
        .search-btn:disabled {
          background: #2d2d3a;
          border-color: #2d2d3a;
          cursor: not-allowed;
          color: #6b7280;
        }

        .search-btn-shimmer::after {
          content: '';
          position: absolute;
          top: 0;
          left: -60%;
          width: 40%;
          height: 100%;
          background: rgba(255,255,255,0.12);
          transform: skewX(-20deg);
          animation: shimmer 2.5s infinite;
        }
        @keyframes shimmer {
          0% { left: -60%; }
          100% { left: 140%; }
        }

        .search-kbd {
          position: absolute;
          right: 14px;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 3px;
          padding: 2px 6px;
          font-size: 11px;
          color: rgba(107,114,128,0.6);
          font-family: 'DM Sans', monospace;
          pointer-events: none;
          transition: opacity 0.2s;
        }
        .focused .search-kbd, .search-input:not(:placeholder-shown) ~ .search-kbd {
          opacity: 0;
        }

        .loading-dots {
          display: inline-flex;
          gap: 3px;
          align-items: center;
        }
        .loading-dots span {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: currentColor;
          animation: dot-bounce 1.2s infinite;
        }
        .loading-dots span:nth-child(2) { animation-delay: 0.2s; }
        .loading-dots span:nth-child(3) { animation-delay: 0.4s; }
        @keyframes dot-bounce {
          0%, 80%, 100% { opacity: 0.3; transform: scale(0.8); }
          40% { opacity: 1; transform: scale(1); }
        }
      `}</style>

      <form
        onSubmit={handleSubmit}
        className={`search-wrapper${focused ? " focused" : ""}`}
      >
        <div className={`search-input-wrap${focused ? " focused" : ""}`}>
          <span className="search-icon">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle
                cx="7"
                cy="7"
                r="5.5"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M11 11L14 14"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="Search a film… Interstellar, Parasite, 2001"
            className="search-input"
          />
          {!focused && !query && <span className="search-kbd">⌘K</span>}
        </div>

        <button
          type="submit"
          disabled={loading || !query.trim()}
          className={`search-btn${!loading && query.trim() ? " search-btn-shimmer" : ""}`}
        >
          {loading ? (
            <span className="loading-dots">
              <span />
              <span />
              <span />
            </span>
          ) : (
            "Search"
          )}
        </button>
      </form>
    </>
  );
}
