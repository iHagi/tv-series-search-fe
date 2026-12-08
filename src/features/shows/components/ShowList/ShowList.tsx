import type { ShowSummary } from '../../types/show.types'
import { ShowCard } from '../ShowCard/ShowCard'
import styles from './ShowList.module.css'

interface ShowListProps {
  shows: ShowSummary[]
  fromSearch: string
}

export function ShowList({ shows, fromSearch }: ShowListProps) {
  return (
    <ul className={styles.list} aria-label="Search results">
      {shows.map((show) => (
        <li key={show.id}>
          <ShowCard show={show} fromSearch={fromSearch} />
        </li>
      ))}
    </ul>
  )
}
