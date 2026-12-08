import { Link } from 'react-router'
import type { ShowSummary } from '../../types/show.types'
import { showDetailsPath, type ShowLinkState } from '../../../../app/routes'
import styles from './ShowCard.module.css'

interface ShowCardProps {
  show: ShowSummary
  fromSearch: string
}

export function ShowCard({ show, fromSearch }: ShowCardProps) {
  const linkState: ShowLinkState = { fromSearch }

  return (
    <Link to={showDetailsPath(show.id)} state={linkState} className={styles.card}>
      <div className={styles.image}>
        {show.imageUrl && <img src={show.imageUrl} alt={`Poster for ${show.name}`} loading="lazy" />}
      </div>
      <div className={styles.body}>
        <h2 className={styles.title}>{show.name}</h2>
        <p className={styles.meta}>
          {show.premieredYear !== null && <span>{show.premieredYear}</span>}
          {show.rating !== null && (
            <span aria-label={`Rated ${show.rating} out of 10`}>★ {show.rating}</span>
          )}
        </p>
        {show.genres.length > 0 && <p className={styles.genres}>{show.genres.join(' · ')}</p>}
      </div>
    </Link>
  )
}