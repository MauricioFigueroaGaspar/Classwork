"use client";

import { useState } from "react";
import {
  getAffiliationLogo,
  isGoodAffiliation,
} from "@/app/data/affiliations";

export default function MovieCard({ movie, vote, onLike, onDislike, onMore }) {
  const [hovered, setHovered] = useState(false);
  const affiliation = movie.best_character.affiliation;
  const good = isGoodAffiliation(affiliation);
  const color = good ? "primary" : "danger";
  const image = hovered
    ? getAffiliationLogo(affiliation)
    : `/images/${movie.poster}`;

  return (
    <article
      className={`card h-100 shadow-sm ${hovered ? `border-${color}` : ""}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img
        src={image}
        className="card-img-top"
        alt={hovered ? `${affiliation} logo` : movie.title}
        style={{
          height: "320px",
          objectFit: hovered ? "contain" : "cover",
          backgroundColor: "#f8f9fa",
        }}
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{movie.title}</h5>
        <h6 className="card-subtitle mb-2 text-body-secondary">{movie.year}</h6>
        <p className={`small fw-bold text-${color} mb-2`}>
          {hovered ? affiliation : ""}
        </p>
        <div className="mt-auto d-flex align-items-center gap-2">
          <button className="btn btn-outline-primary btn-sm" onClick={onLike}>
            Like ({vote.likes})
          </button>
          <button className="btn btn-outline-danger btn-sm" onClick={onDislike}>
            Dislike ({vote.dislikes})
          </button>
          <button className="btn btn-link ms-auto p-0" onClick={onMore}>
            More...
          </button>
        </div>
      </div>
    </article>
  );
}
