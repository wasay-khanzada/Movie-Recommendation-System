<div align="center">

# 🎬 CineAI

### AI-Powered Full-Stack Film Discovery Platform

A hybrid movie recommendation system combining **content-based (TF-IDF)** and **collaborative filtering** techniques, built on a React frontend, an Express.js REST API, and a Python Flask machine learning service.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![React](https://img.shields.io/badge/Frontend-React-61DAFB?logo=react&logoColor=black)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Backend-Node.js-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/API-Express-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Python](https://img.shields.io/badge/ML%20Service-Python-3776AB?logo=python&logoColor=white)](https://www.python.org/)
[![Flask](https://img.shields.io/badge/ML%20API-Flask-000000?logo=flask&logoColor=white)](https://flask.palletsprojects.com/)

[Live Demo](#) · [Report Bug](../../issues) · [Request Feature](../../issues)

</div>

---

## 📖 Overview

**CineAI** helps users discover movies through intelligent search, curated browsing, and personalized recommendations. It's a three-tier application: a polished React client, a Node.js/Express API that handles authentication and persistence, and a dedicated Python/Flask machine learning service that powers content-based, collaborative filtering, and hybrid recommendations from pre-trained model artifacts.

The project was built as a full-stack demonstration of how modern web development, backend API design, and applied recommendation-systems ML can be integrated into a single cohesive product.

## ✨ Features

| Feature                   | Description                                                                                         |
| ------------------------- | --------------------------------------------------------------------------------------------------- |
| 🔍 **Live Search**        | Search movies by title with results ranked by popularity and relevance                              |
| 🎯 **AI Recommendations** | Content-based (TF-IDF), collaborative filtering, and hybrid recommendation modes                    |
| 🔥 **Popular Now**        | Curated list of trending/top-rated titles as a default discovery surface                            |
| 🔐 **Authentication**     | Secure JWT-based registration and login                                                             |
| 📌 **Watchlist**          | Save movies with status tracking — _Want to Watch_, _Watching_, _Watched_                           |
| ⭐ **Ratings**            | Rate any movie on a 1–10 scale, with saved/updatable ratings per user                               |
| ❤️ **Favorites**          | Mark and manage favorite titles                                                                     |
| 🎨 **Cinematic UI**       | Dark-themed, editorial-style interface with detailed movie pages (cast, director, genres, synopsis) |

## 📸 Screenshots

<div align="center">

### Discover — Hero Search

![Discover Page](screenshots/discover.png)

### Popular Now

![Popular Now](screenshots/popular-now.png)

<table>
<tr>
<td width="50%">

**Movie Detail**
![Movie Detail](screenshots/movie-detail.png)

</td>
<td width="50%">

**Ratings & Watchlist Actions**
![Movie Detail Rating](screenshots/movie-detail-rating.png)

</td>
</tr>
<tr>
<td width="50%">

**My Watchlist**
![Watchlist](screenshots/watchlist.png)

</td>
<td width="50%">

**AI Recommendations** — _"You Might Also Like"_
![Recommendations](screenshots/recommendations.png)

</td>
</tr>
</table>

### Sign In

![Sign In](screenshots/sign-in.png)

</div>

> Screenshots live in the [`/screenshots`](screenshots) folder. Update or add new ones there and reference them the same way, e.g. `![Discover Page](screenshots/discover.png)`.

## 🏗️ Architecture

CineAI follows a three-tier architecture:

```
┌─────────────────┐      ┌──────────────────┐      ┌────────────────────┐
│   React Client   │ ───▶ │  Express.js API   │ ───▶ │  Flask ML Service   │
│  (UI / Routing)  │ ◀─── │ (Auth, Watchlist, │ ◀─── │ (TF-IDF, Collab.    │
│                   │      │  Ratings, Proxy)  │      │  Filtering, Hybrid) │
└─────────────────┘      └────────┬─────────┘      └─────────────────────┘
                                   │
                                   ▼
                             ┌───────────┐
                             │  MongoDB   │
                             │ (Mongoose) │
                             └───────────┘
```

- **Frontend Layer** — React SPA responsible for browsing, search, auth flows, and user interaction.
- **Backend Layer** — Node.js/Express REST API. Handles JWT auth, watchlist/rating/favorite CRUD, and proxies recommendation requests to the ML service. Persists user data via MongoDB/Mongoose.
- **Machine Learning Layer** — Python/Flask service that loads pre-trained model artifacts (pickle files) and serves search, popularity, genre, and recommendation endpoints.

## 🛠️ Tech Stack

**Frontend:** React.js, React Router, Context API (auth state)
**Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT
**Machine Learning:** Python, Flask, scikit-learn (TF-IDF vectorization), pandas/numpy
**Enrichment:** TMDB API (optional metadata enrichment)

## 📂 Project Structure

```
Movie-Recommendation-System/
├── client/                  # React frontend
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── MovieDetail.js
│   │   │   └── Watchlist.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── api/
│   │   │   └── api.js
│   │   └── App.js
├── server/                  # Express backend
│   ├── routes/
│   ├── controllers/
│   ├── models/
│   ├── middleware/
│   │   └── auth.js
│   ├── services/
│   │   └── tmdbService.js
│   └── server.js
├── ml-service/               # Flask ML service
│   ├── models/                # pre-trained pickle artifacts
│   ├── app.py
│   └── requirements.txt
└── README.md
```

> Folder names above reflect the intended clean structure — see [Roadmap](#-roadmap) for known cleanup items in the current repo layout.

## 🚀 Getting Started

### Prerequisites

- Node.js ≥ 18
- Python ≥ 3.9
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/wasay-khanzada/Movie-Recommendation-System.git
   cd Movie-Recommendation-System
   ```

2. **Set up the backend**

   ```bash
   cd server
   npm install
   ```

   Create a `.env` file in `server/`:

   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   TMDB_API_KEY=your_tmdb_api_key
   ```

   ```bash
   npm start
   ```

3. **Set up the ML service**

   ```bash
   cd ../ml-service
   pip install -r requirements.txt
   python app.py
   ```

4. **Set up the frontend**

   ```bash
   cd ../client
   npm install
   npm start
   ```

5. Open `http://localhost:3000` in your browser.

## 🔌 API Overview

### Auth

| Method | Endpoint             | Description                    |
| ------ | -------------------- | ------------------------------ |
| POST   | `/api/auth/register` | Register a new user            |
| POST   | `/api/auth/login`    | Authenticate and receive a JWT |

### Movies & Recommendations

| Method | Endpoint                          | Description                                                |
| ------ | --------------------------------- | ---------------------------------------------------------- |
| GET    | `/api/movies/search?q=`           | Search movies by title                                     |
| GET    | `/api/movies/popular`             | Get popular movies                                         |
| GET    | `/api/movies/:id`                 | Get movie details                                          |
| GET    | `/api/movies/:id/recommendations` | Get content-based / collaborative / hybrid recommendations |

### Watchlist / Ratings / Favorites

| Method          | Endpoint         | Description                   |
| --------------- | ---------------- | ----------------------------- |
| GET/POST/DELETE | `/api/watchlist` | Manage a user's watchlist     |
| POST/PUT        | `/api/ratings`   | Save or update a movie rating |
| POST/DELETE     | `/api/favorites` | Toggle a favorite movie       |

> Full request/response schemas can be documented separately (e.g. via Postman collection or OpenAPI spec).

## 🧠 Recommendation Engine

The ML layer is the project's intellectual core:

1. The user selects or searches for a movie.
2. The Express backend forwards the request to the Flask ML service.
3. The ML service applies pre-trained artifacts to compute matches.
4. Results are returned to the frontend as a ranked recommendation list.

**Methods used:**

- **Content-based filtering** — TF-IDF similarity over movie metadata (genres, cast, keywords, overview).
- **Collaborative filtering** — recommendations derived from user rating patterns.
- **Hybrid approach** — blends both scoring methods for richer, more relevant results.

## 🗺️ Roadmap

- [ ] Add automated tests (backend & frontend)
- [ ] Standardize environment configuration across services
- [ ] Containerize with Docker / docker-compose
- [ ] Make the ML training pipeline reproducible (currently relies on pre-trained pickle artifacts)
- [ ] Clean up duplicate/legacy frontend folders
- [ ] Add an admin/analytics dashboard for recommendation performance
- [ ] Expand user profile personalization (recent activity, recommendation history)

See open [issues](../../issues) for a full list of proposed features and known issues.

## 🤝 Contributing

Contributions are welcome! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on how to get started.

## 📝 License

Distributed under the MIT License. See [LICENSE](LICENSE) for more information.

## 🙏 Acknowledgements

- [TMDB](https://www.themoviedb.org/) — movie metadata enrichment
- [scikit-learn](https://scikit-learn.org/) — TF-IDF vectorization for content-based filtering

---

<div align="center">
Made with 🎥 by <a href="https://github.com/wasay-khanzada">wasay-khanzada</a>
</div>
