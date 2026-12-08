import { generatePath } from 'react-router'

/** URL paths, kept in one place so links and route definitions cannot drift apart. */
export const SEARCH_PATH = '/'
export const SHOW_DETAILS_PATH = '/shows/:id'

/** Builds a show's detail URL from SHOW_DETAILS_PATH, so the URL format is written down only once. */
export const showDetailsPath = (id: number) => generatePath(SHOW_DETAILS_PATH, { id: String(id) })

/** Navigation state passed from search results to the detail view */
export interface ShowLinkState {
  fromSearch: string
}
