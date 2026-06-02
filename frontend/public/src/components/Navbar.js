import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logoutUser } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => { logoutUser(); navigate('/login'); };
  const isActive = (path) => location.pathname === path;

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 200,
      background: scrolled ? 'rgba(10,10,13,0.97)' : 'rgba(10,10,13,0.8)',
      backdropFilter: 'blur(20px)',
      borderBottom: `1px solid ${scrolled ? 'rgba(37,37,48,0.8)' : 'transparent'}`,
      transition: 'all 0.3s ease',
    }}>
      <div style={{ maxWidth: 1300, margin: '0 auto', padding: '0 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 }}>

        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <div style={{
            width: 36, height: 36, background: '#e63946',
            borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 18px rgba(230,57,70,0.5)',
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
              <path d="M18 3v2h-2V3H8v2H6V3H4v18h2v-2h2v2h8v-2h2v2h2V3h-2zM8 17H6v-2h2v2zm0-4H6v-2h2v2zm0-4H6V7h2v2zm10 8h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V7h2v2z"/>
            </svg>
          </div>
          <span style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 26, letterSpacing: 2, color: '#f0eff5' }}>
            CINE<span style={{ color: '#e63946' }}>AI</span>
          </span>
        </Link>

        {/* Center Nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {[{ label: 'Discover', path: '/' }, ...(user ? [{ label: 'Watchlist', path: '/watchlist' }] : [])].map(({ label, path }) => (
            <Link key={path} to={path} style={{
              padding: '7px 16px', borderRadius: 8, fontSize: 14, fontWeight: 500,
              color: isActive(path) ? '#f0eff5' : '#a0a0b0',
              background: isActive(path) ? 'rgba(230,57,70,0.12)' : 'transparent',
              border: isActive(path) ? '1px solid rgba(230,57,70,0.25)' : '1px solid transparent',
              transition: 'all 0.2s', textDecoration: 'none',
            }}
              onMouseEnter={e => { if (!isActive(path)) e.currentTarget.style.color = '#f0eff5'; }}
              onMouseLeave={e => { if (!isActive(path)) e.currentTarget.style.color = '#a0a0b0'; }}
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Right Side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {user ? (
            <>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 10,
                background: 'rgba(37,37,48,0.6)', borderRadius: 10,
                padding: '6px 14px', border: '1px solid rgba(37,37,48,0.8)',
              }}>
                <div style={{
                  width: 28, height: 28, borderRadius: '50%',
                  background: 'linear-gradient(135deg, #e63946, #c1121f)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 12, fontWeight: 700, color: '#fff',
                }}>
                  {(user.name || user.username || user.email || 'U')[0].toUpperCase()}
                </div>
                <span style={{ color: '#f0eff5', fontSize: 13, fontWeight: 500 }}>
                  {user.name || user.username || user.email?.split('@')[0]}
                </span>
              </div>
              <button onClick={handleLogout} style={{
                background: 'transparent', border: '1px solid rgba(37,37,48,0.8)',
                color: '#a0a0b0', padding: '7px 16px', borderRadius: 8,
                cursor: 'pointer', fontSize: 13, fontWeight: 500, transition: 'all 0.2s',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#e63946'; e.currentTarget.style.color = '#e63946'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(37,37,48,0.8)'; e.currentTarget.style.color = '#a0a0b0'; }}>
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" style={{
              background: '#e63946', color: '#fff', padding: '8px 22px',
              borderRadius: 8, fontSize: 14, fontWeight: 600, textDecoration: 'none',
              boxShadow: '0 4px 14px rgba(230,57,70,0.35)', transition: 'all 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(230,57,70,0.5)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 14px rgba(230,57,70,0.35)'; }}>
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
