import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login, signup } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [signupSuccess, setSignupSuccess] = useState(false);
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSignupSuccess(false);
    try {
      if (mode === "login") {
        const res = await login({ email: form.email, password: form.password });
        const { token, user } = res.data;
        loginUser(user, token);
        navigate("/");
      } else {
        await signup({
          username: form.username,
          email: form.email,
          password: form.password,
        });
        setSignupSuccess(true);
        setForm({ username: "", email: "", password: "" });
        setTimeout(() => {
          setMode("login");
          setSignupSuccess(false);
        }, 1500);
      }
    } catch (err) {
      setError(
        err.response?.data?.error ||
          err.response?.data?.message ||
          "Something went wrong. Check your backend.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=DM+Sans:wght@400;500;600&display=swap');

        .login-page {
          min-height: 80vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          position: relative;
        }
        .login-page::before {
          content: '';
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background:
            radial-gradient(ellipse at 20% 50%, rgba(230,57,70,0.04) 0%, transparent 60%),
            radial-gradient(ellipse at 80% 20%, rgba(230,57,70,0.03) 0%, transparent 50%);
          pointer-events: none;
          z-index: 0;
        }

        .login-card {
          position: relative;
          z-index: 1;
          background: rgba(13,13,20,0.95);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 12px;
          padding: 2.75rem;
          width: 100%;
          max-width: 420px;
          box-shadow: 0 24px 64px rgba(0,0,0,0.6);
        }

        .login-logo-wrap {
          text-align: center;
          margin-bottom: 2.5rem;
        }

        .login-logo-icon {
          width: 48px; height: 48px;
          border-radius: 10px;
          background: rgba(230,57,70,0.1);
          border: 1px solid rgba(230,57,70,0.2);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1rem;
        }

        .login-logo-text {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 26px;
          font-weight: 700;
          color: #f1f0f5;
          margin: 0;
          letter-spacing: -0.5px;
        }

        .login-tabs {
          display: flex;
          background: rgba(6,6,10,0.8);
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 6px;
          padding: 3px;
          margin-bottom: 2rem;
          gap: 3px;
        }

        .tab-btn {
          flex: 1;
          padding: 9px;
          border-radius: 4px;
          border: none;
          font-family: 'DM Sans', sans-serif;
          font-weight: 600;
          font-size: 13px;
          letter-spacing: 0.04em;
          cursor: pointer;
          transition: all 0.25s cubic-bezier(0.34,1.56,0.64,1);
        }
        .tab-btn.active {
          background: #e63946;
          color: #fff;
          box-shadow: 0 2px 12px rgba(230,57,70,0.3);
        }
        .tab-btn.inactive {
          background: transparent;
          color: #4b5563;
        }
        .tab-btn.inactive:hover { color: #9ca3af; }

        .success-msg {
          background: rgba(21,128,61,0.08);
          border: 1px solid rgba(21,128,61,0.25);
          border-left: 3px solid #15803d;
          border-radius: 4px;
          padding: 10px 14px;
          margin-bottom: 1.25rem;
          color: #86efac;
          font-size: 13px;
          font-family: 'DM Sans', sans-serif;
          text-align: center;
        }

        .error-msg {
          background: rgba(230,57,70,0.05);
          border: 1px solid rgba(230,57,70,0.2);
          border-left: 3px solid #e63946;
          border-radius: 4px;
          padding: 10px 14px;
          margin-bottom: 1.25rem;
          color: #fca5a5;
          font-size: 13px;
          font-family: 'DM Sans', sans-serif;
        }

        .field-label {
          display: block;
          color: #4b5563;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          font-family: 'DM Sans', sans-serif;
          margin-bottom: 7px;
        }

        .field-wrap {
          position: relative;
          margin-bottom: 1.25rem;
        }

        .field-input {
          width: 100%;
          padding: 12px 14px;
          background: rgba(6,6,10,0.8);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 5px;
          color: #f1f0f5;
          font-size: 14px;
          font-family: 'DM Sans', sans-serif;
          outline: none;
          transition: border-color 0.25s, box-shadow 0.25s;
          box-sizing: border-box;
        }
        .field-input::placeholder { color: #374151; }
        .field-input:focus {
          border-color: rgba(230,57,70,0.4);
          box-shadow: 0 0 0 3px rgba(230,57,70,0.08);
        }

        .submit-btn {
          width: 100%;
          padding: 14px;
          border-radius: 6px;
          border: none;
          font-family: 'DM Sans', sans-serif;
          font-weight: 600;
          font-size: 14px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.25s;
          margin-top: 0.5rem;
        }
        .submit-btn.active {
          background: #e63946;
          color: #fff;
          box-shadow: 0 4px 20px rgba(230,57,70,0.3);
        }
        .submit-btn.active:hover {
          background: #c0303b;
          transform: translateY(-1px);
          box-shadow: 0 6px 24px rgba(230,57,70,0.4);
        }
        .submit-btn.disabled {
          background: #1a1a24;
          color: #374151;
          cursor: not-allowed;
        }

        .switch-mode {
          text-align: center;
          margin-top: 1.75rem;
          color: #374151;
          font-size: 13px;
          font-family: 'DM Sans', sans-serif;
        }
        .switch-btn {
          background: none;
          border: none;
          color: #e63946;
          cursor: pointer;
          font-weight: 600;
          font-size: 13px;
          font-family: 'DM Sans', sans-serif;
          padding: 0;
          transition: color 0.2s;
        }
        .switch-btn:hover { color: #c0303b; }

        .divider-line {
          height: 1px;
          background: rgba(255,255,255,0.04);
          margin: 1.75rem 0;
        }
      `}</style>

      <div className="login-page">
        <div className="login-card">
          {/* Logo */}
          <div className="login-logo-wrap">
            <div className="login-logo-icon">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <path d="M7 6.5L16.5 11L7 15.5V6.5Z" fill="#e63946" />
                <rect
                  x="5"
                  y="6"
                  width="1.5"
                  height="10"
                  rx="0.75"
                  fill="#e63946"
                  fillOpacity="0.5"
                />
              </svg>
            </div>
            <h1 className="login-logo-text">
              Cine<span style={{ color: "#e63946" }}>AI</span>
            </h1>
            <p
              style={{
                color: "#374151",
                fontSize: 13,
                fontFamily: "'DM Sans', sans-serif",
                margin: "4px 0 0",
              }}
            >
              {mode === "login" ? "Welcome back" : "Create your account"}
            </p>
          </div>

          {/* Tabs */}
          <div className="login-tabs">
            {["login", "signup"].map((m) => (
              <button
                key={m}
                onClick={() => {
                  setMode(m);
                  setError("");
                  setSignupSuccess(false);
                }}
                className={`tab-btn ${mode === m ? "active" : "inactive"}`}
              >
                {m === "login" ? "Sign In" : "Sign Up"}
              </button>
            ))}
          </div>

          {signupSuccess && (
            <div className="success-msg">
              ✓ Account created! Redirecting to Sign In…
            </div>
          )}
          {error && <div className="error-msg">{error}</div>}

          <form onSubmit={handleSubmit}>
            {mode === "signup" && (
              <div className="field-wrap">
                <label className="field-label">Username</label>
                <input
                  type="text"
                  name="username"
                  value={form.username}
                  onChange={handleChange}
                  placeholder="your_username"
                  required
                  className="field-input"
                />
              </div>
            )}
            <div className="field-wrap">
              <label className="field-label">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                className="field-input"
              />
            </div>
            <div className="field-wrap" style={{ marginBottom: "1.75rem" }}>
              <label className="field-label">Password</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
                className="field-input"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`submit-btn ${loading ? "disabled" : "active"}`}
            >
              {loading
                ? "Please wait…"
                : mode === "login"
                  ? "Sign In"
                  : "Create Account"}
            </button>
          </form>

          <div className="divider-line" />

          <p className="switch-mode">
            {mode === "login" ? "No account? " : "Already have one? "}
            <button
              className="switch-btn"
              onClick={() => {
                setMode(mode === "login" ? "signup" : "login");
                setError("");
                setSignupSuccess(false);
              }}
            >
              {mode === "login" ? "Sign Up" : "Sign In"}
            </button>
          </p>
        </div>
      </div>
    </>
  );
}
