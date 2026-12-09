import type { ShowDetails } from '../../types/show.types'
import { formatDate } from '../../utils/dateFormatter'
import styles from './ShowDetailsView.module.css'

interface ShowDetailsViewProps {
  show: ShowDetails
}

/** One row of the facts list. Missing facts are left out, not shown blank. */
function Fact({ label, value }: { label: string; value: string | null }) {
  if (value === null) return null
  return (
    <div className={styles.fact}>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  )
}

export function ShowDetailsView({ show }: ShowDetailsViewProps) {
  // Fall back to the list-size poster if there is no full-size one.
  const posterUrl = show.largeImageUrl ?? show.imageUrl

  return (
    <>
      <header className={styles.header}>
        <h1 className={styles.title}>{show.name}</h1>
        <p className={styles.rating}>
          {show.rating === null ? 'Not rated yet' : `★ ${show.rating} / 10`}
        </p>
      </header>

      <div className={styles.layout}>
        <div className={styles.poster}>
          {posterUrl && <img src={posterUrl} alt={`Poster for ${show.name}`} />}
        </div>

        <div className={styles.info}>
          <p className={styles.summary}>{show.summary ?? 'No summary available for this series.'}</p>

          <dl className={styles.facts}>
            <Fact label="Status" value={show.status} />
            <Fact label="Premiered" value={show.premiered && formatDate(show.premiered)} />
            <Fact label="Ended" value={show.ended && formatDate(show.ended)} />
            <Fact label="Broadcaster" value={show.broadcaster} />
            <Fact label="Language" value={show.language} />
            <Fact label="Runtime" value={show.runtime === null ? null : `${show.runtime} min`} />
            <Fact label="Genres" value={show.genres.length > 0 ? show.genres.join(', ') : null} />
          </dl>

          {show.officialSite && (
            <a href={show.officialSite} target="_blank" rel="noopener noreferrer" className={styles.site}>
              Official website
            </a>
          )}
        </div>
      </div>
    </>
  )
}
