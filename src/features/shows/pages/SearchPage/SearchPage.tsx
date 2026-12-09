import { useLocation } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { searchShows } from '../../api/shows.api'
import { ShowList } from '../../components/ShowList/ShowList'
import { useSearchQuery } from '../../hooks/useSearchQuery'
import { useSlowRequest } from '../../hooks/useSlowRequest'
import { getErrorMessage } from '../../../../api/errorMessage'
import styles from './SearchPage.module.css'

export function SearchPage() {
  const { inputValue, query, onChange, onSubmit } = useSearchQuery()
  const { search } = useLocation()

  const result = useQuery({
    queryKey: ['search', query],
    queryFn: ({ signal }) => searchShows(query, signal),
    enabled: query !== '',
  })
  // isLoading - a disabled query (empty search) stays "pending" forever.
  const isSlow = useSlowRequest(result.isLoading ? query : null)

  return (
    <section className={styles.page}>
      <form className={styles.form} role="search" onSubmit={onSubmit}>
        <label htmlFor="show-search" className={styles.label}>
          Search for TV series by name
        </label>
        <input
          id="show-search"
          className={styles.input}
          type="search"
          placeholder="e.g. The office"
          autoComplete="off"
          autoFocus
          value={inputValue}
          onChange={(event) => onChange(event.target.value)}
        />
      </form>

      {query === '' && (
        <p className={styles.hint}>Start typing to find your favorite TV series.</p>
      )}

      {result.isLoading && (
        <p className={styles.hint} role="status">
          {isSlow ? 'This is taking longer than usual. Your internet connection may be slow.' : 'Loading…'}
        </p>
      )}

      {result.isError && (
        <div className={styles.hint} role="alert">
          <p>{getErrorMessage(result.error)}</p>
          <button type="button" onClick={() => result.refetch()}>
            Try again
          </button>
        </div>
      )}

      {result.status === 'success' &&
        (result.data.length > 0 ? (
          <ShowList shows={result.data} fromSearch={search} />
        ) : (
          <p className={styles.hint} role="status">
            No TV shows found for “{query}”. Try again.
          </p>
        ))}
    </section>
  )
}
