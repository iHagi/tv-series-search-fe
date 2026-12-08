import { Link } from 'react-router'
import { SEARCH_PATH } from '../../../../app/routes'
import styles from './NotFoundPage.module.css'

export function NotFoundPage() {
  return (
    <section className={styles.page}>
      <h1>Page not found</h1>
      <p>There is nothing at this address.</p>
      <Link to={SEARCH_PATH}>Go to search</Link>
    </section>
  )
}
