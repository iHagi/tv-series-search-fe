import type { ShowSummary } from '../../types/show.types'
import { ShowCard } from '../ShowCard/ShowCard'

interface ShowListProps {
  shows: ShowSummary[]
  fromSearch: string
}

export function ShowList({ shows, fromSearch }: ShowListProps) {
  return (
    <ul aria-label="Search results">
      {shows.map((show) => (
        <li key={show.id}>
          <ShowCard show={show} fromSearch={fromSearch} />
        </li>
      ))}
    </ul>
  )
}
