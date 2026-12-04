"use client";

import { useState } from "react";

export default function CommentForm({ onSubmit }) {
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!name.trim() || !comment.trim()) {
      return;
    }

    onSubmit(name.trim(), comment.trim());
    setName("");
    setComment("");
  }

  return (
    <form className="row g-2" onSubmit={handleSubmit}>
      <div className="col-12 col-md-4">
        <input
          className="form-control"
          placeholder="Your name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </div>
      <div className="col-12 col-md-6">
        <input
          className="form-control"
          placeholder="Your comment"
          value={comment}
          onChange={(event) => setComment(event.target.value)}
        />
      </div>
      <div className="col-12 col-md-2">
        <button className="btn btn-primary w-100" type="submit">
          Send
        </button>
      </div>
    </form>
  );
}
