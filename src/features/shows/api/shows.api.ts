import { tvMazeClient } from '../../../api/tvMazeClient'
import type { ShowDetails, ShowSummary } from '../types/show.types'
import type { TvMazeSearchResult, TvMazeShow } from '../types/tvmaze.types'
import { toShowDetails, toShowSummary } from './showMappers'


/** Searches series by name. TVmaze returns at most 10 results, best match first. */
export async function searchShows(query: string, signal?: AbortSignal): Promise<ShowSummary[]> {
  const { data } = await tvMazeClient.get<TvMazeSearchResult[]>('/search/shows', {
    params: { q: query },
    signal
  })
  return data.map((result) => toShowSummary(result.show))
}

/** Loads one series by id. Rejects with a 404, if the id does not exist. */
export async function getShow(id: number, signal?: AbortSignal): Promise<ShowDetails> {
  const { data } = await tvMazeClient.get<TvMazeShow>(`/shows/${id}`, { signal })
  return toShowDetails(data)
}