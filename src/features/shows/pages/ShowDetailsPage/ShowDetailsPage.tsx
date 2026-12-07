import { useQuery } from '@tanstack/react-query'
import { Link, useParams } from 'react-router'
import { getShow } from '../../api/shows.api'
import { ShowDetailsView } from './ShowDetailsView'
import styles from './ShowDetailsPage.module.css'

export function ShowDetailsPage() {
  const { id } = useParams()
  const showId = Number(id)
  const isValidId = Number.isInteger(showId) && showId > 0

  const result = useQuery({
    queryKey: ['shows', showId],
    queryFn: ({ signal }) => getShow(showId, signal),
    enabled: isValidId,
  })

  return (
    <article className={styles.page}>
        <Link to="/" className={styles.back}>
        ← Back to search
         </Link>
        <>
        {result.isPending && <p className={styles.page}>Loading…</p>}
        {result.isError && <p className={styles.page}>Something went wrong.</p>}
        {result.status === 'success' && <ShowDetailsView show={result.data} />}
        </>
    </article>
  )
}