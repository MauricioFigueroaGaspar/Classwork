async function request(url, options) {
  const response = await fetch(url, options)

  if (!response.ok) {
    throw new Error('Request failed')
  }

  return response.json()
}

export function getMovies() {
  return request('/api/movies')
}

export function getMovie(id) {
  return request(`/api/movies/${id}`)
}

export function likeMovie(id) {
  return request(`/api/movies/${id}/like`, { method: 'PUT' })
}

export function dislikeMovie(id) {
  return request(`/api/movies/${id}/dislike`, { method: 'PUT' })
}

export function addComment(id, name, comment) {
  return request(`/api/movies/${id}/comments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, comment }),
  })
}
