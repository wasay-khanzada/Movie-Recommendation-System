# Contributing to CineAI

First off, thank you for considering contributing to CineAI! 🎬 This project combines a React frontend, an Express/MongoDB backend, and a Python/Flask ML service, so contributions across the stack — UI, API, or recommendation logic — are all welcome.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How Can I Contribute?](#how-can-i-contribute)
- [Development Setup](#development-setup)
- [Project Structure](#project-structure)
- [Coding Guidelines](#coding-guidelines)
- [Commit Message Guidelines](#commit-message-guidelines)
- [Pull Request Process](#pull-request-process)
- [Reporting Bugs](#reporting-bugs)
- [Suggesting Enhancements](#suggesting-enhancements)

## Code of Conduct

This project and everyone participating in it is expected to treat others with respect. Be kind, be constructive, and assume good intent. Harassment or disrespectful conduct of any kind will not be tolerated.

## How Can I Contribute?

- 🐛 **Report bugs** via [Issues](../../issues)
- 💡 **Suggest features** via [Issues](../../issues) with the `enhancement` label
- 🧪 **Add tests** — the backend and frontend currently lack automated test coverage
- 📖 **Improve documentation** — README clarity, API docs, code comments
- 🧹 **Refactor** — help clean up duplicate/legacy frontend structure
- 🐳 **DevOps** — Docker/CI contributions are especially welcome
- 🧠 **ML improvements** — enhancements to the recommendation pipeline, training reproducibility, or model evaluation

## Development Setup

1. Fork the repository and clone your fork:
   ```bash
   git clone https://github.com/<your-username>/Movie-Recommendation-System.git
   cd Movie-Recommendation-System
   ```

2. Create a new branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. Install dependencies for each service:
   ```bash
   cd server && npm install
   cd ../client && npm install
   cd ../ml-service && pip install -r requirements.txt
   ```

4. Set up environment variables as described in the [README](README.md#installation).

5. Run each service locally (backend, ML service, then frontend) and verify your changes.

## Project Structure

Please keep contributions within the appropriate layer:

- `client/` — React UI, routing, and auth context
- `server/` — Express routes, controllers, models, middleware
- `ml-service/` — Flask app, recommendation logic, model artifacts

If a change spans multiple layers (e.g. a new feature needing a new API route and a new UI page), please describe the full scope in your PR description.

## Coding Guidelines

- **JavaScript/React:** Follow existing code style; prefer functional components and hooks. Keep components focused and colocate related logic.
- **Node/Express:** Keep route definitions thin — business logic belongs in controllers/services.
- **Python/Flask:** Follow [PEP 8](https://peps.python.org/pep-0008/). Keep model-loading and inference logic separate from route handlers where possible.
- **General:** Write self-documenting code with clear naming; add comments for non-obvious logic (especially recommendation scoring).
- **Tests:** New features should include tests where feasible. If the area you're touching has no existing test setup, feel free to propose one.

## Commit Message Guidelines

Use clear, descriptive commit messages, ideally following [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add hybrid recommendation weighting option
fix: correct duplicate watchlist entry validation
docs: update API endpoint table in README
refactor: consolidate duplicate frontend folders
test: add unit tests for rating controller
chore: update dependencies
```

## Pull Request Process

1. Ensure your branch is up to date with `main` before opening a PR.
2. Update documentation (README, CHANGELOG) if your change affects usage or public behavior.
3. Add a clear PR description: what changed, why, and how it was tested.
4. Link related issues (e.g. `Closes #12`).
5. Ensure the app builds and runs locally without errors.
6. A maintainer will review your PR and may request changes before merging.

## Reporting Bugs

When filing a bug report, please include:

- A clear, descriptive title
- Steps to reproduce the issue
- Expected vs. actual behavior
- Screenshots, if applicable
- Environment details (OS, Node/Python version, browser)

## Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. Please include:

- A clear description of the problem the enhancement solves
- Proposed solution or approach
- Any relevant mockups, references, or alternatives considered

---

Thanks again for helping improve CineAI! 🍿
