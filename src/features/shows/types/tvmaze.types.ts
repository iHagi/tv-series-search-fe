/**
 * Raw TVmaze response shapes, limited to the fields this app reads.
 * Docs: https://www.tvmaze.com/api
 */

interface TvMazeImage {
  medium: string
  original: string
}

interface TvMazeBroadcaster {
  name: string
}

export interface TvMazeShow {
  id: number
  name: string
  genres: string[]
  status: string | null
  language: string | null
  runtime: number | null
  averageRuntime: number | null
  premiered: string | null
  ended: string | null
  officialSite: string | null
  rating: { average: number | null }
  network: TvMazeBroadcaster | null
  webChannel: TvMazeBroadcaster | null
  image: TvMazeImage | null
  summary: string | null
}

export interface TvMazeSearchResult {
  score: number
  show: TvMazeShow
}
