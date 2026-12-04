import express from "express";
import { Movie } from "../models/Movie.js";

export const movieRoutes = express.Router();

movieRoutes.get("/", async (req, res) => {
  const movies = await Movie.find().sort({ episode: 1 });
  res.json(movies);
});

movieRoutes.get("/:id", async (req, res) => {
  const movie = await Movie.findOne({ episode: req.params.id });

  if (!movie) {
    return res.status(404).json({ error: "Movie not found" });
  }

  res.json(movie);
});

movieRoutes.put("/:id/like", async (req, res) => {
  const movie = await Movie.findOneAndUpdate(
    { episode: req.params.id },
    { $inc: { likes: 1 } },
    { new: true }
  );

  if (!movie) {
    return res.status(404).json({ error: "Movie not found" });
  }

  res.json(movie);
});

movieRoutes.put("/:id/dislike", async (req, res) => {
  const movie = await Movie.findOneAndUpdate(
    { episode: req.params.id },
    { $inc: { dislikes: 1 } },
    { new: true }
  );

  if (!movie) {
    return res.status(404).json({ error: "Movie not found" });
  }

  res.json(movie);
});

movieRoutes.post("/:id/comments", async (req, res) => {
  const { name, comment } = req.body;

  if (!name || !comment) {
    return res.status(400).json({ error: "name and comment are required" });
  }

  const movie = await Movie.findOne({ episode: req.params.id });

  if (!movie) {
    return res.status(404).json({ error: "Movie not found" });
  }

  movie.comments.push({ name, comment });
  await movie.save();

  res.json(movie);
});
