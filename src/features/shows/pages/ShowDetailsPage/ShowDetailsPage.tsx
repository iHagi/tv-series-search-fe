import { useQuery } from '@tanstack/react-query'
import { Link, useLocation, useParams } from 'react-router'
import { getShow } from '../../api/shows.api'
import { useIsSlowRequest } from '../../hooks/useIsSlowRequest'
import { ShowDetailsView } from './ShowDetailsView'
import styles from './ShowDetailsPage.module.css'
import { SEARCH_PATH, type ShowLinkState } from '../../../../app/routes'
import { getErrorMessage, NOT_FOUND_MESSAGE } from '../../../../api/errorMessage'

export function ShowDetailsPage() {
  const { id } = useParams()
  // Validation - positive whole number id is valid
  const showId = Number(id)
  const isValidId = Number.isInteger(showId) && showId > 0

  const { state } = useLocation()
  const fromSearch = (state as ShowLinkState | null)?.fromSearch ?? ''
  const backToSearch = { pathname: SEARCH_PATH, search: fromSearch }

  const result = useQuery({
    queryKey: ['shows', showId],
    queryFn: ({ signal }) => getShow(showId, signal),
    enabled: isValidId,
  })

  const isSlow = useIsSlowRequest(result.isLoading ? String(showId) : null)

  return (
    <article className={styles.page}>
      <Link to={backToSearch} className={styles.back}>
        ← Back to search
      </Link>

      {!isValidId && (
        <p className={styles.message} role="alert">
          {NOT_FOUND_MESSAGE}
        </p>
      )}

      {result.isLoading && (
        <p className={styles.message} role="status">
          {isSlow ? 'This is taking longer than usual. Your internet connection may be slow.' : 'Loading…'}
        </p>
      )}

      {result.isError && (
        <div className={styles.message} role="alert">
          <p>{getErrorMessage(result.error)}</p>
          <button type="button" onClick={() => result.refetch()}>
            Try again
          </button>
        </div>
      )}

      {result.status === 'success' && <ShowDetailsView show={result.data} />}
    </article>
  )
}
