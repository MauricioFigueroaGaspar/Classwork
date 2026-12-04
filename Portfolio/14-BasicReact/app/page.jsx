"use client";

import { useState } from "react";
import MovieCard from "@/components/MovieCard";
import MovieDetail from "@/components/MovieDetail";
import movies from "@/app/data/movies";

const initialVotes = Object.fromEntries(
  movies.map((movie) => [movie.episode, { likes: 0, dislikes: 0 }])
);

export default function Home() {
  const [selectedEpisode, setSelectedEpisode] = useState(null);
  const [votes, setVotes] = useState(initialVotes);
  const [comments, setComments] = useState({});

  const selectedMovie = movies.find(
    (movie) => movie.episode === selectedEpisode
  );

  function handleLike(episode) {
    setVotes((current) => ({
      ...current,
      [episode]: {
        ...current[episode],
        likes: current[episode].likes + 1,
      },
    }));
  }

  function handleDislike(episode) {
    setVotes((current) => ({
      ...current,
      [episode]: {
        ...current[episode],
        dislikes: current[episode].dislikes + 1,
      },
    }));
  }

  function handleAddComment(episode, name, comment) {
    setComments((current) => ({
      ...current,
      [episode]: [...(current[episode] || []), { name, comment }],
    }));
  }

  return (
    <main className="container py-4">
      <header className="text-center mb-4">
        <h1 className="display-5 fw-bold">Star Wars Fandom</h1>
        <p className="text-body-secondary">
          Hover a card to see its affiliation, then open the details.
        </p>
      </header>

      <div className="row g-4">
        {movies.map((movie) => (
          <div className="col-12 col-sm-6 col-lg-4" key={movie.episode}>
            <MovieCard
              movie={movie}
              vote={votes[movie.episode]}
              onLike={() => handleLike(movie.episode)}
              onDislike={() => handleDislike(movie.episode)}
              onMore={() => setSelectedEpisode(movie.episode)}
            />
          </div>
        ))}
      </div>

      {selectedMovie && (
        <MovieDetail
          movie={selectedMovie}
          comments={comments[selectedMovie.episode] || []}
          onAddComment={(name, comment) =>
            handleAddComment(selectedMovie.episode, name, comment)
          }
          onClose={() => setSelectedEpisode(null)}
        />
      )}
    </main>
  );
}
