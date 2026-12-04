"use client";

import CommentForm from "./CommentForm";
import { isGoodAffiliation } from "@/app/data/affiliations";

export default function MovieDetail({
  movie,
  comments,
  onAddComment,
  onClose,
}) {
  const character = movie.best_character;
  const good = isGoodAffiliation(character.affiliation);

  return (
    <section className="mt-5">
      <div className="card shadow-sm">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-start mb-3">
            <h2 className="h3 mb-0">Detail: {movie.title}</h2>
            <button
              className="btn-close"
              type="button"
              aria-label="Close detail"
              onClick={onClose}
            />
          </div>

          <div className="row g-4 align-items-start">
            <div className="col-12 col-md-4">
              <img
                src={`/images/${character.image}`}
                alt={character.name}
                className="img-fluid rounded"
              />
            </div>
            <div className="col-12 col-md-8">
              <h3 className="h4">{character.name}</h3>
              <span
                className={`badge ${good ? "text-bg-primary" : "text-bg-danger"}`}
              >
                {character.affiliation}
              </span>
              <p className="mt-3 mb-0">{character.bio}</p>
            </div>
          </div>

          <hr />

          <h3 className="h5">Comments</h3>
          {comments.length === 0 ? (
            <p className="text-body-secondary">
              There are no comments for this movie yet.
            </p>
          ) : (
            <ul className="list-group mb-3">
              {comments.map((entry, index) => (
                <li className="list-group-item" key={index}>
                  <strong>{entry.name}</strong>
                  <p className="mb-0">{entry.comment}</p>
                </li>
              ))}
            </ul>
          )}

          <CommentForm onSubmit={onAddComment} />
        </div>
      </div>
    </section>
  );
}
