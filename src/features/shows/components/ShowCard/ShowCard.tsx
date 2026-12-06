import { Link } from 'react-router'
import type { ShowSummary } from '../../types/show.types'
import { showDetailsPath } from '../../../../app/routes'

interface ShowCardProps {
  show: ShowSummary
  fromSearch: string
}

export function ShowCard({ show, fromSearch }: ShowCardProps) {
  const linkState = { fromSearch }

  return (
    <Link to={showDetailsPath(show.id)} state={linkState} >
      <h2>{show.name}</h2>
      <p>{show.rating}</p>
    </Link>
  )
}