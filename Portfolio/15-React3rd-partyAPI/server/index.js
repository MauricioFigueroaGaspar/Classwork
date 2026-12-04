import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import { Movie } from "./models/Movie.js";
import { movieRoutes } from "./routes/movieRoutes.js";
import movies from "./data/movies.js";

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());
app.use("/api/movies", movieRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Server error" });
});

await connectDB();

const count = await Movie.countDocuments();

if (count === 0) {
  await Movie.insertMany(movies);
  console.log("Movies inserted");
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
