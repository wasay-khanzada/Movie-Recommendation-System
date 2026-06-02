const express = require("express");
const router = express.Router();
const {
  search,
  recommend,
  popular,
  byGenre,
  genres,
  detail,
} = require("../controllers/moviesController");

router.get("/search", search);
router.get("/recommend", recommend);
router.get("/popular", popular);
router.get("/genres", genres);
router.get("/genre", byGenre);
router.get("/:id", detail);

module.exports = router;
