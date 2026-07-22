# Changelog

All notable changes to CineAI will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Planned
- Automated test suite for backend and frontend
- Docker / docker-compose setup for local and production environments
- Reproducible ML training pipeline (beyond current pre-trained pickle artifacts)
- Cleanup of duplicate/legacy frontend folders
- Admin/analytics dashboard for recommendation performance
- Expanded user profile personalization (recent activity, recommendation history)

## [1.0.0] - 2026-07-22

### Added
- Initial full-stack release of CineAI
- React frontend with Discover, Movie Detail, and Watchlist pages
- JWT-based user authentication (registration and login)
- Movie search and browsing via the Flask ML service
- "Popular Now" curated discovery section
- Hybrid recommendation engine:
  - Content-based filtering (TF-IDF over movie metadata)
  - Collaborative filtering (based on user rating patterns)
  - Hybrid scoring combining both approaches
- Watchlist feature with status tracking (Want to Watch / Watching / Watched)
- Movie rating system (1–10 scale, saved and updatable per user)
- Favorites feature for personalized movie marking
- Movie detail pages with synopsis, cast, director, genres, and rating
- MongoDB/Mongoose data models for Users, Watchlist, and Ratings
- Optional TMDB integration for metadata enrichment
- Dark, editorial-style UI theme

### Known Issues
- Duplicate/legacy frontend folders present in repository structure
- Favorites feature relies on a user schema field that needs consistency review
- No automated test coverage yet
- Local development requires manual multi-service startup (no Docker setup yet)
- ML models are shipped as pre-trained pickle artifacts without a documented reproducible training pipeline

[Unreleased]: https://github.com/wasay-khanzada/Movie-Recommendation-System/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/wasay-khanzada/Movie-Recommendation-System/releases/tag/v1.0.0
