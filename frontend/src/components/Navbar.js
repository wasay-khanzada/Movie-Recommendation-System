import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logoutUser } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=DM+Sans:wght@400;500;600&display=swap');

        .nav-link {
          position: relative;
          color: #6b7280;
          text-decoration: none;
          font-size: 13px;
          font-weight: 500;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          font-family: 'DM Sans', sans-serif;
          transition: color 0.25s;
          padding-bottom: 2px;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 0;
          height: 1px;
          background: #e63946;
          transition: width 0.3s ease;
        }
        .nav-link:hover { color: #f1f0f5; }
        .nav-link:hover::after { width: 100%; }
        .nav-link.active { color: #f1f0f5; }
        .nav-link.active::after { width: 100%; }

        .logout-btn {
          background: transparent;
          border: 1px solid rgba(255,255,255,0.08);
          color: #6b7280;
          padding: 6px 16px;
          border-radius: 4px;
          cursor: pointer;
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          font-family: 'DM Sans', sans-serif;
          transition: all 0.25s;
        }
        .logout-btn:hover {
          border-color: #e63946;
          color: #e63946;
          background: rgba(230,57,70,0.06);
        }

        .signin-btn {
          position: relative;
          overflow: hidden;
          background: #e63946;
          color: #fff;
          text-decoration: none;
          padding: 8px 20px;
          border-radius: 4px;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          font-family: 'DM Sans', sans-serif;
          transition: background 0.25s, transform 0.2s;
        }
        .signin-btn:hover {
          background: #c0303b;
          transform: translateY(-1px);
        }

        .user-chip {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .user-avatar {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: linear-gradient(135deg, #e63946 0%, #9b1c27 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 11px;
          font-weight: 700;
          color: #fff;
          letter-spacing: 0.5px;
          flex-shrink: 0;
        }

        .nav-divider {
          width: 1px;
          height: 16px;
          background: rgba(255,255,255,0.08);
        }

        .logo-glow {
          position: relative;
        }
        .logo-glow::before {
          content: '';
          position: absolute;
          inset: -4px;
          border-radius: 6px;
          background: radial-gradient(ellipse at center, rgba(230,57,70,0.15) 0%, transparent 70%);
          pointer-events: none;
        }

        .nav-ticker {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent 0%, rgba(230,57,70,0.6) 30%, rgba(230,57,70,0.6) 70%, transparent 100%);
          opacity: 0;
          transition: opacity 0.4s;
        }
        .nav-scrolled .nav-ticker { opacity: 1; }
      `}</style>

      <nav
        className={scrolled ? "nav-scrolled" : ""}
        style={{
          background: scrolled ? "rgba(6,6,10,0.97)" : "rgba(10,10,15,0.85)",
          borderBottom: "1px solid rgba(255,255,255,0.04)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          position: "sticky",
          top: 0,
          zIndex: 100,
          transition: "background 0.35s ease",
        }}
      >
        <div className="nav-ticker" />

        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "0 1.5rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 60,
          }}
        >
          {/* Logo */}
          <Link
            to="/"
            style={{
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
            className="logo-glow"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 22 22"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                width="22"
                height="22"
                rx="5"
                fill="#e63946"
                fillOpacity="0.12"
              />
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
            <span
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 22,
                fontWeight: 700,
                color: "#f1f0f5",
                letterSpacing: "-0.3px",
                lineHeight: 1,
              }}
            >
              Cine<span style={{ color: "#e63946" }}>AI</span>
            </span>
          </Link>

          {/* Right Side */}
          <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
            <Link
              to="/"
              className={`nav-link${isActive("/") ? " active" : ""}`}
            >
              Discover
            </Link>

            {user && (
              <Link
                to="/watchlist"
                className={`nav-link${isActive("/watchlist") ? " active" : ""}`}
              >
                Watchlist
              </Link>
            )}

            <div className="nav-divider" />

            {user ? (
              <div className="user-chip">
                <div className="user-avatar">
                  {(user.name || user.email || "U").charAt(0).toUpperCase()}
                </div>
                <span
                  style={{
                    color: "#9ca3af",
                    fontSize: 13,
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  <span style={{ color: "#e63946", fontWeight: 600 }}>
                    {user.name || user.email?.split("@")[0]}
                  </span>
                </span>
                <button onClick={handleLogout} className="logout-btn">
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/login" className="signin-btn">
                Sign In
              </Link>
            )}
          </div>
        </div>
      </nav>
    </>
  );
}
