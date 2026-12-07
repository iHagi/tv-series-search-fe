import type { ShowDetails } from '../../types/show.types'

export function ShowDetailsView({ show }: { show: ShowDetails }) {
  return (
    <article>
      <h1>{show.name}</h1>
      {show.imageUrl && <img src={show.imageUrl} alt={`Poster for ${show.name}`} />}
      <p>{show.summary ?? 'No summary available.'}</p>
      <p>Rating: {show.rating ?? 'Not rated yet'}</p>
      <p>Genres: {show.genres.join(', ') || '—'}</p>
      <p>Premiered: {show.premiered ?? '—'}</p>
      <p>Status: {show.status ?? '—'}</p>
    </article>
  )
}
