import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login, signup } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPass, setShowPass] = useState(false);
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      let res;
      if (mode === 'login') res = await login({ email: form.email, password: form.password });
      else res = await signup({ username: form.username, email: form.email, password: form.password });
      loginUser(res.data.user, res.data.token);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Check your backend.');
    } finally { setLoading(false); }
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '2rem', position: 'relative', overflow: 'hidden',
      background: '#0a0a0d',
    }}>
      {/* Background effects */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', top: '20%', left: '25%', width: 500, height: 500, background: 'radial-gradient(circle, rgba(230,57,70,0.07) 0%, transparent 65%)', borderRadius: '50%' }}/>
        <div style={{ position: 'absolute', bottom: '10%', right: '20%', width: 350, height: 350, background: 'radial-gradient(circle, rgba(99,102,241,0.05) 0%, transparent 65%)', borderRadius: '50%' }}/>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(255,255,255,0.015) 1px, transparent 1px)', backgroundSize: '40px 40px' }}/>
      </div>

      <div style={{ width: '100%', maxWidth: 440, position: 'relative', zIndex: 1 }}>
        {/* Card */}
        <div style={{
          background: 'rgba(17,17,22,0.9)', borderRadius: 20,
          border: '1px solid rgba(37,37,48,0.8)', padding: '2.5rem',
          backdropFilter: 'blur(20px)',
          boxShadow: '0 25px 60px rgba(0,0,0,0.5)',
          animation: 'fadeUp 0.4s ease',
        }}>
          {/* Logo */}
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={{
              width: 56, height: 56, background: 'linear-gradient(135deg, #e63946, #c1121f)',
              borderRadius: 14, margin: '0 auto 14px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 8px 24px rgba(230,57,70,0.4)',
            }}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="white">
                <path d="M18 3v2h-2V3H8v2H6V3H4v18h2v-2h2v2h8v-2h2v2h2V3h-2zM8 17H6v-2h2v2zm0-4H6v-2h2v2zm0-4H6V7h2v2zm10 8h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V7h2v2z"/>
              </svg>
            </div>
            <h1 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 30, color: '#f0eff5', letterSpacing: 2, margin: '0 0 4px' }}>
              CINE<span style={{ color: '#e63946' }}>AI</span>
            </h1>
            <p style={{ color: '#60607a', fontSize: 13 }}>
              {mode === 'login' ? 'Welcome back! Sign in to continue.' : 'Join to get personalized recommendations.'}
            </p>
          </div>

          {/* Toggle */}
          <div style={{
            display: 'flex', background: 'rgba(10,10,13,0.6)', borderRadius: 12,
            padding: 4, marginBottom: '1.75rem', border: '1px solid rgba(37,37,48,0.6)',
          }}>
            {['login', 'signup'].map(m => (
              <button key={m} onClick={() => { setMode(m); setError(''); }} style={{
                flex: 1, padding: '10px', borderRadius: 9, border: 'none',
                background: mode === m ? 'rgba(230,57,70,0.15)' : 'transparent',
                color: mode === m ? '#e63946' : '#60607a',
                fontWeight: 600, fontSize: 14, cursor: 'pointer', transition: 'all 0.2s',
                fontFamily: 'Outfit, sans-serif',
                boxShadow: mode === m ? 'inset 0 0 0 1px rgba(230,57,70,0.35)' : 'none',
              }}>
                {m === 'login' ? 'Sign In' : 'Sign Up'}
              </button>
            ))}
          </div>

          {/* Error */}
          {error && (
            <div style={{
              background: 'rgba(230,57,70,0.08)', border: '1px solid rgba(230,57,70,0.3)',
              borderRadius: 10, padding: '11px 14px', marginBottom: '1.25rem',
              color: '#fca5a5', fontSize: 13, display: 'flex', alignItems: 'center', gap: 9,
            }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {mode === 'signup' && (
              <Field label="Username" name="username" type="text" value={form.username}
                onChange={handleChange} placeholder="Your username" required />
            )}
            <Field label="Email Address" name="email" type="email" value={form.email}
              onChange={handleChange} placeholder="you@example.com" required />
            <div>
              <label style={{ display: 'block', color: '#a0a0b0', fontSize: 13, fontWeight: 500, marginBottom: 7 }}>Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPass ? 'text' : 'password'} name="password" value={form.password}
                  onChange={handleChange} placeholder="••••••••" required
                  style={{
                    width: '100%', padding: '12px 44px 12px 14px', background: 'rgba(10,10,13,0.7)',
                    border: '1px solid rgba(37,37,48,0.8)', borderRadius: 10,
                    color: '#f0eff5', fontSize: 15, outline: 'none', boxSizing: 'border-box',
                    fontFamily: 'Outfit, sans-serif', transition: 'border-color 0.2s',
                  }}
                  onFocus={e => e.target.style.borderColor = '#e63946'}
                  onBlur={e => e.target.style.borderColor = 'rgba(37,37,48,0.8)'}
                />
                <button type="button" onClick={() => setShowPass(!showPass)} style={{
                  position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', color: '#60607a', cursor: 'pointer', padding: 2,
                }}>
                  {showPass
                    ? <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                    : <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  }
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading} style={{
              padding: '14px', borderRadius: 12, border: 'none', marginTop: 4,
              background: loading ? 'rgba(37,37,48,0.6)' : 'linear-gradient(135deg, #e63946, #c1121f)',
              color: loading ? '#60607a' : '#fff', fontWeight: 700, fontSize: 15,
              cursor: loading ? 'not-allowed' : 'pointer', transition: 'all 0.2s',
              fontFamily: 'Outfit, sans-serif', letterSpacing: 0.3,
              boxShadow: !loading ? '0 6px 20px rgba(230,57,70,0.35)' : 'none',
            }}>
              {loading ? (
                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
                  <span style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.7s linear infinite' }}/>
                  Please wait...
                </span>
              ) : mode === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <p style={{ color: '#60607a', fontSize: 13, textAlign: 'center', marginTop: '1.5rem' }}>
            {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <button onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError(''); }} style={{
              background: 'none', border: 'none', color: '#e63946', cursor: 'pointer',
              fontWeight: 600, fontSize: 13, fontFamily: 'Outfit, sans-serif',
            }}>
              {mode === 'login' ? 'Sign Up' : 'Sign In'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

function Field({ label, name, type, value, onChange, placeholder, required }) {
  const [focused, setFocused] = useState(false);
  return (
    <div>
      <label style={{ display: 'block', color: '#a0a0b0', fontSize: 13, fontWeight: 500, marginBottom: 7 }}>{label}</label>
      <input type={type} name={name} value={value} onChange={onChange}
        placeholder={placeholder} required={required}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        style={{
          width: '100%', padding: '12px 14px', background: 'rgba(10,10,13,0.7)',
          border: `1px solid ${focused ? '#e63946' : 'rgba(37,37,48,0.8)'}`,
          borderRadius: 10, color: '#f0eff5', fontSize: 15, outline: 'none',
          boxSizing: 'border-box', fontFamily: 'Outfit, sans-serif', transition: 'border-color 0.2s',
          boxShadow: focused ? '0 0 0 3px rgba(230,57,70,0.1)' : 'none',
        }}
      />
    </div>
  );
}
