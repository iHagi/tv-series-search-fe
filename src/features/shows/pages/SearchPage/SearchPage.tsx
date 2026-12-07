import { useLocation } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { searchShows } from '../../api/shows.api'
import { ShowList } from '../../components/ShowList/ShowList'
import { useSearchQuery } from '../../hooks/useSearchQuery'
import styles from './SearchPage.module.css'

export function SearchPage() {
  const { inputValue, query, onChange, onSubmit } = useSearchQuery()
  const { search } = useLocation()

  const result = useQuery({
    queryKey: ['search', query],
    queryFn: ({ signal }) => searchShows(query, signal),
    enabled: query !== '',
  })

  return (
    <section className={styles.page}>
      <form className={styles.form} role="search" onSubmit={onSubmit}>
        <label htmlFor="show-search" className={styles.label}>
          Search TV series
        </label>
        <input
          id="show-search"
          className={styles.input}
          type="search"
          placeholder="e.g. Breaking Bad"
          autoComplete="off"
          autoFocus
          value={inputValue}
          onChange={(event) => onChange(event.target.value)}
        />
      </form>

      {/* {result.status === 'idle' && (
        <p className={styles.hint}>Start typing to find your favorite TV series.</p>
      )} */}

      {result.status === 'success' &&
        (result.data.length > 0 ? (
          <ShowList shows={result.data} fromSearch={search} />
        ) : (
          <p className={styles.hint} role="status">
            No TV series found for “{query}”. Check the spelling or try another name.
          </p>
        ))}
    </section>
  )
}
