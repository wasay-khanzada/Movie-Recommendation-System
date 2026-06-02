# CineAI - Movie Recommendation Frontend

## Setup

```bash
npm install
cp .env.example .env
# Edit .env with your backend URL
npm start
```

## Backend API Endpoints Expected

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/login | Login |
| POST | /api/auth/signup | Register |
| GET | /api/movies/search?q= | Search movies |
| GET | /api/movies/:id | Movie detail |
| GET | /api/movies/popular | Popular movies |
| GET | /api/recommend/:id | ML recommendations |
| GET | /api/watchlist | Get watchlist |
| POST | /api/watchlist | Add to watchlist |
| DELETE | /api/watchlist/:id | Remove from watchlist |
| POST | /api/ratings | Rate a movie |
| POST | /api/favorites/toggle | Toggle favorite |

## Project Structure

```
src/
├── components/
│   ├── Navbar.js        # Top navigation
│   ├── MovieCard.js     # Reusable movie card
│   └── SearchBar.js     # Search input
├── pages/
│   ├── Home.js          # Search + Popular movies
│   ├── MovieDetail.js   # Movie info + AI recs
│   ├── Watchlist.js     # Saved movies
│   └── Login.js         # Auth page
├── services/
│   └── api.js           # All Axios API calls
└── context/
    └── AuthContext.js   # Global auth state
```
