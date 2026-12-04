import { useState } from 'react'
import { Button, Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { getAffiliationLogo, isGoodAffiliation } from '../affiliations'

function MovieCard({ movie, onLike, onDislike }) {
  const [hovered, setHovered] = useState(false)
  const affiliation = movie.best_character.affiliation
  const color = isGoodAffiliation(affiliation) ? 'primary' : 'danger'
  const image = hovered
    ? getAffiliationLogo(affiliation)
    : `/images/${movie.poster}`

  return (
    <Card
      className={`h-100 ${hovered ? `border-${color}` : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Card.Img
        variant="top"
        src={image}
        alt={hovered ? affiliation : movie.title}
        style={{
          height: 300,
          objectFit: hovered ? 'contain' : 'cover',
          backgroundColor: '#f8f9fa',
        }}
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title>{movie.title}</Card.Title>
        <Card.Subtitle className="mb-2 text-muted">{movie.year}</Card.Subtitle>
        <p className={`small fw-bold text-${color}`}>
          {hovered ? affiliation : ' '}
        </p>
        <div className="mt-auto d-flex align-items-center gap-2">
          <Button
            size="sm"
            variant="outline-primary"
            onClick={() => onLike(movie.episode)}
          >
            Like ({movie.likes})
          </Button>
          <Button
            size="sm"
            variant="outline-danger"
            onClick={() => onDislike(movie.episode)}
          >
            Dislike ({movie.dislikes})
          </Button>
          <Link className="ms-auto" to={`/movie/${movie.episode}`}>
            More...
          </Link>
        </div>
      </Card.Body>
    </Card>
  )
}

export default MovieCard
