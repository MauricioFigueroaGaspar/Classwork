import { useEffect, useState } from 'react'
import { Alert, Col, Container, Row, Spinner } from 'react-bootstrap'
import MovieCard from '../components/MovieCard'
import { dislikeMovie, getMovies, likeMovie } from '../api'

function Home() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getMovies()
      .then(setMovies)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  async function handleLike(id) {
    try {
      const updated = await likeMovie(id)
      setMovies((current) =>
        current.map((movie) => (movie.episode === id ? updated : movie))
      )
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleDislike(id) {
    try {
      const updated = await dislikeMovie(id)
      setMovies((current) =>
        current.map((movie) => (movie.episode === id ? updated : movie))
      )
    } catch (err) {
      setError(err.message)
    }
  }

  if (loading) {
    return (
      <Container className="py-4">
        <Spinner animation="border" />
      </Container>
    )
  }

  if (error) {
    return (
      <Container className="py-4">
        <Alert variant="danger">{error}</Alert>
      </Container>
    )
  }

  return (
    <Container className="py-4">
      <h1 className="mb-4">Star Wars Fandom</h1>
      <Row className="g-4">
        {movies.map((movie) => (
          <Col xs={12} sm={6} lg={4} key={movie.episode}>
            <MovieCard
              movie={movie}
              onLike={handleLike}
              onDislike={handleDislike}
            />
          </Col>
        ))}
      </Row>
    </Container>
  )
}

export default Home
