import { Link, Route, Routes } from 'react-router'
import { SearchPage } from '../features/shows/pages/SearchPage/SearchPage'
import { ShowDetailsPage } from '../features/shows/pages/ShowDetailsPage/ShowDetailsPage'
import { NotFoundPage } from '../features/shows/components/NotFoundPage/NotFoundPage'
import { SEARCH_PATH, SHOW_DETAILS_PATH } from './routes'
import styles from './App.module.css'

export function App() {
  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <Link to={SEARCH_PATH} className={styles.brand}>
          TV Series Search
        </Link>
      </header>

      <main className={styles.main}>
        <Routes>
          <Route path={SEARCH_PATH} element={<SearchPage />} />
          <Route path={SHOW_DETAILS_PATH} element={<ShowDetailsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <footer className={styles.footer}>
        Data from{' '}
        <a href="https://www.tvmaze.com" target="_blank" rel="noopener noreferrer">
          TVmaze
        </a>
        .
      </footer>
    </div>
  )
}
