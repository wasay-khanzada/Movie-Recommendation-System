import pickle
import re
import numpy as np
import pandas as pd
from flask import Flask, request, jsonify
from flask_cors import CORS

# ─────────────────────────────────────────────
#  Boot
# ─────────────────────────────────────────────
app = Flask(__name__)
CORS(app)

print("⏳ Loading model artifacts...")

with open("model.pkl", "rb") as f:
    model_data = pickle.load(f)

with open("similarity.pkl", "rb") as f:
    sim_data = pickle.load(f)

# Unpack
movies           = model_data["movies"]
tfidf            = model_data["tfidf"]
movie_index      = model_data["movie_index"]
collab_movie_ids = model_data["collab_movie_ids"]
collab_index     = model_data["collab_index"]
cosine_sim       = sim_data["cosine_sim"]
collab_sim       = sim_data["collab_sim"]

movies = movies.reset_index(drop=True)

print(f"✅ Flask ML server ready — {len(movies)} movies loaded")


# ─────────────────────────────────────────────
#  Helpers
# ─────────────────────────────────────────────
def movie_to_dict(row):
    """Convert a movies DataFrame row to a clean JSON-safe dict."""
    return {
        "movieId"     : int(row["movieId"]),
        "title"       : str(row["clean_title"]),
        "year"        : int(row["year"]) if pd.notna(row.get("year")) else None,
        "genres"      : str(row["genres"]),
        "avg_rating"  : float(round(row["avg_rating"], 2)),
        "rating_count": int(row["rating_count"]),
    }


def find_movie_idx(title_query):
    """
    Fuzzy-match a query string against the movie index.
    Returns (df_index, matched_title) or raises ValueError.
    """
    q = title_query.strip().lower()
    matches = [t for t in movie_index.index if q in t]
    if not matches:
        raise ValueError(f'No movie found matching "{title_query}"')
    best = matches[0]
    idx  = movie_index[best]
    if isinstance(idx, pd.Series):
        idx = idx.iloc[0]
    return int(idx), best


def get_content_recs(title_query, n=10):
    idx, _ = find_movie_idx(title_query)
    scores = list(enumerate(cosine_sim[idx]))
    scores = sorted(scores, key=lambda x: x[1], reverse=True)
    scores = [s for s in scores if s[0] != idx][:n]
    results = []
    for rank, (i, score) in enumerate(scores, 1):
        d = movie_to_dict(movies.iloc[i])
        d["similarity_score"] = round(float(score), 4)
        d["rank"] = rank
        results.append(d)
    return results


def get_collab_recs(title_query, n=10):
    idx, _ = find_movie_idx(title_query)
    movie_id = int(movies.iloc[idx]["movieId"])

    if movie_id not in collab_index:
        raise ValueError(f'Not enough ratings for collaborative filtering on this movie.')

    c_idx  = collab_index[movie_id]
    scores = list(enumerate(collab_sim[c_idx]))
    scores = sorted(scores, key=lambda x: x[1], reverse=True)
    scores = [s for s in scores if s[0] != c_idx][:n]

    rec_ids = [collab_movie_ids[s[0]] for s in scores]
    sims    = {collab_movie_ids[s[0]]: round(float(s[1]), 4) for s in scores}

    subset = movies[movies["movieId"].isin(rec_ids)].copy()
    results = []
    for rank, mid in enumerate(rec_ids, 1):
        row = subset[subset["movieId"] == mid]
        if row.empty:
            continue
        d = movie_to_dict(row.iloc[0])
        d["similarity_score"] = sims[mid]
        d["rank"] = rank
        results.append(d)
    return results


def get_hybrid_recs(title_query, n=10, cw=0.5, colw=0.5):
    try:
        content_recs = get_content_recs(title_query, n=n * 2)
    except ValueError as e:
        raise e

    try:
        collab_recs = get_collab_recs(title_query, n=n * 2)
        collab_scores = {r["movieId"]: r["similarity_score"] for r in collab_recs}
    except ValueError:
        collab_scores = {}
        cw, colw = 1.0, 0.0

    content_scores = {r["movieId"]: r["similarity_score"] for r in content_recs}
    all_ids = set(content_scores) | set(collab_scores)

    hybrid = {
        mid: round(cw * content_scores.get(mid, 0) + colw * collab_scores.get(mid, 0), 4)
        for mid in all_ids
    }

    top_ids = sorted(hybrid, key=hybrid.get, reverse=True)[:n]
    subset  = movies[movies["movieId"].isin(top_ids)]

    results = []
    for rank, mid in enumerate(top_ids, 1):
        row = subset[subset["movieId"] == mid]
        if row.empty:
            continue
        d = movie_to_dict(row.iloc[0])
        d["hybrid_score"] = hybrid[mid]
        d["rank"] = rank
        results.append(d)
    return results


# ─────────────────────────────────────────────
#  Routes
# ─────────────────────────────────────────────

@app.route("/", methods=["GET"])
def health():
    return jsonify({
        "status" : "ok",
        "message": "🎬 Movie Recommendation ML API is running",
        "movies" : len(movies),
        "endpoints": [
            "GET  /health",
            "GET  /search?q=<title>&limit=<n>",
            "GET  /recommend?title=<title>&n=<n>&type=hybrid|content|collab",
            "GET  /popular?limit=<n>&min_ratings=<n>",
            "GET  /genre?name=<genre>&limit=<n>",
            "GET  /genres",
            "GET  /movie/<movieId>",
        ]
    })


@app.route("/health", methods=["GET"])
def health_check():
    return jsonify({"status": "ok", "movies_loaded": len(movies)})


# ── Search ──────────────────────────────────
@app.route("/search", methods=["GET"])
def search():
    query = request.args.get("q", "").strip()
    limit = int(request.args.get("limit", 10))

    if not query:
        return jsonify({"error": "Query parameter 'q' is required"}), 400
    if limit < 1 or limit > 50:
        limit = 10

    q_lower = query.lower()
    mask    = movies["clean_title"].str.lower().str.contains(q_lower, na=False)
    results = (
        movies[mask]
        .sort_values("rating_count", ascending=False)
        .head(limit)
    )

    return jsonify({
        "query"  : query,
        "count"  : len(results),
        "results": [movie_to_dict(row) for _, row in results.iterrows()],
    })


# ── Recommend ───────────────────────────────
@app.route("/recommend", methods=["GET"])
def recommend():
    title      = request.args.get("title", "").strip()
    n          = int(request.args.get("n", 10))
    rec_type   = request.args.get("type", "hybrid").lower()
    cw         = float(request.args.get("content_weight", 0.5))
    colw       = float(request.args.get("collab_weight", 0.5))

    if not title:
        return jsonify({"error": "Parameter 'title' is required"}), 400

    n = max(1, min(n, 30))

    try:
        if rec_type == "content":
            recs = get_content_recs(title, n=n)
        elif rec_type == "collab":
            recs = get_collab_recs(title, n=n)
        else:
            recs = get_hybrid_recs(title, n=n, cw=cw, colw=colw)

        return jsonify({
            "query"           : title,
            "type"            : rec_type,
            "count"           : len(recs),
            "recommendations" : recs,
        })

    except ValueError as e:
        return jsonify({"error": str(e)}), 404


# ── Popular ─────────────────────────────────
@app.route("/popular", methods=["GET"])
def popular():
    limit       = int(request.args.get("limit", 20))
    min_ratings = int(request.args.get("min_ratings", 50))

    limit = max(1, min(limit, 50))

    C       = movies["avg_rating"].mean()
    popular = movies[movies["rating_count"] >= min_ratings].copy()
    popular["score"] = (
        (popular["rating_count"] / (popular["rating_count"] + min_ratings)) * popular["avg_rating"] +
        (min_ratings / (popular["rating_count"] + min_ratings)) * C
    ).round(4)

    top = popular.sort_values("score", ascending=False).head(limit)

    results = []
    for rank, (_, row) in enumerate(top.iterrows(), 1):
        d = movie_to_dict(row)
        d["score"] = float(row["score"])
        d["rank"]  = rank
        results.append(d)

    return jsonify({"count": len(results), "movies": results})


# ── Genre filter ────────────────────────────
@app.route("/genre", methods=["GET"])
def by_genre():
    genre = request.args.get("name", "").strip()
    limit = int(request.args.get("limit", 20))

    if not genre:
        return jsonify({"error": "Parameter 'name' is required"}), 400

    limit = max(1, min(limit, 50))
    mask  = movies["genres"].str.contains(genre, case=False, na=False)
    subset = movies[mask].copy()

    if subset.empty:
        return jsonify({"error": f'No movies found for genre "{genre}"'}), 404

    subset["score"] = subset["avg_rating"] * np.log1p(subset["rating_count"])
    top = subset.sort_values("score", ascending=False).head(limit)

    return jsonify({
        "genre"  : genre,
        "count"  : len(top),
        "movies" : [movie_to_dict(row) for _, row in top.iterrows()],
    })


# ── All genres ──────────────────────────────
@app.route("/genres", methods=["GET"])
def all_genres():
    all_g = set()
    for g_str in movies["genres"].dropna():
        for g in g_str.split("|"):
            if g != "(no genres listed)":
                all_g.add(g)
    return jsonify({"genres": sorted(all_g)})


# ── Single movie detail ─────────────────────
@app.route("/movie/<int:movie_id>", methods=["GET"])
def movie_detail(movie_id):
    row = movies[movies["movieId"] == movie_id]
    if row.empty:
        return jsonify({"error": f"Movie with id {movie_id} not found"}), 404

    d    = movie_to_dict(row.iloc[0])
    title = row.iloc[0]["clean_title"]

    # Also return similar movies
    try:
        similar = get_hybrid_recs(title, n=6)
    except Exception:
        similar = []

    d["similar"] = similar
    return jsonify(d)


# ─────────────────────────────────────────────
#  Run
# ─────────────────────────────────────────────
if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5001, debug=True)