import { useEffect, useState } from 'react'
import {
  Alert,
  Badge,
  Button,
  Card,
  Col,
  Container,
  Form,
  ListGroup,
  Row,
  Spinner,
} from 'react-bootstrap'
import { Link, useParams } from 'react-router-dom'
import { addComment, getMovie } from '../api'
import { isGoodAffiliation } from '../affiliations'

function MovieDetail() {
  const { id } = useParams()
  const [movie, setMovie] = useState(null)
  const [error, setError] = useState('')
  const [name, setName] = useState('')
  const [comment, setComment] = useState('')

  useEffect(() => {
    getMovie(id)
      .then(setMovie)
      .catch((err) => setError(err.message))
  }, [id])

  async function handleSubmit(event) {
    event.preventDefault()

    if (!name.trim() || !comment.trim()) {
      return
    }

    try {
      const updated = await addComment(id, name, comment)
      setMovie(updated)
      setName('')
      setComment('')
    } catch (err) {
      setError(err.message)
    }
  }

  if (error) {
    return (
      <Container className="py-4">
        <Alert variant="danger">{error}</Alert>
      </Container>
    )
  }

  if (!movie) {
    return (
      <Container className="py-4">
        <Spinner animation="border" />
      </Container>
    )
  }

  const character = movie.best_character
  const good = isGoodAffiliation(character.affiliation)

  return (
    <Container className="py-4">
      <Link to="/">Back to movies</Link>
      <Card className="mt-3">
        <Card.Body>
          <h1 className="h3">{movie.title}</h1>
          <Row className="g-4 align-items-start">
            <Col xs={12} md={4}>
              <img
                className="img-fluid rounded"
                src={`/images/${character.image}`}
                alt={character.name}
              />
            </Col>
            <Col xs={12} md={8}>
              <h2 className="h4">{character.name}</h2>
              <Badge bg={good ? 'primary' : 'danger'}>
                {character.affiliation}
              </Badge>
              <p className="mt-3">{character.bio}</p>
              <p className="mb-0">
                Likes: {movie.likes} | Dislikes: {movie.dislikes}
              </p>
            </Col>
          </Row>

          <hr />

          <h2 className="h4">Comments</h2>
          {movie.comments.length === 0 ? (
            <p>No comments yet.</p>
          ) : (
            <ListGroup className="mb-3">
              {movie.comments.map((entry, index) => (
                <ListGroup.Item key={index}>
                  <strong>{entry.name}</strong>
                  <p className="mb-0">{entry.comment}</p>
                </ListGroup.Item>
              ))}
            </ListGroup>
          )}

          <Form onSubmit={handleSubmit} className="row g-2">
            <Col xs={12} md={4}>
              <Form.Control
                placeholder="Your name"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </Col>
            <Col xs={12} md={6}>
              <Form.Control
                placeholder="Your comment"
                value={comment}
                onChange={(event) => setComment(event.target.value)}
              />
            </Col>
            <Col xs={12} md={2}>
              <Button className="w-100" type="submit">
                Send
              </Button>
            </Col>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  )
}

export default MovieDetail
