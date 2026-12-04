import mongoose from "mongoose";

const characterSchema = new mongoose.Schema(
  {
    name: String,
    affiliation: String,
    image: String,
    bio: String,
  },
  { _id: false }
);

const commentSchema = new mongoose.Schema(
  {
    name: String,
    comment: String,
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const movieSchema = new mongoose.Schema({
  episode: { type: String, unique: true },
  title: String,
  year: Number,
  poster: String,
  best_character: characterSchema,
  likes: { type: Number, default: 0 },
  dislikes: { type: Number, default: 0 },
  comments: [commentSchema],
});

export const Movie = mongoose.model("Movie", movieSchema);
