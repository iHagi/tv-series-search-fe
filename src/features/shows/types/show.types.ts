/** The app's own view of a series. */
export interface ShowSummary {
  id: number
  name: string
  // List-size poster. 
  imageUrl: string | null
  premieredYear: number | null
  rating: number | null
  genres: string[]
}

export interface ShowDetails extends ShowSummary {
  // Full-size poster.
  largeImageUrl: string | null
  // Plain text, HTML removed. 
  summary: string | null
  status: string | null
  // ISO date, e.g. "2012-04-15".
  premiered: string | null
  // ISO date, e.g. "2012-04-15".
  ended: string | null
  // TV network or streaming service.
  broadcaster: string | null
  language: string | null
  // Episode length in minutes.
  runtime: number | null
  officialSite: string | null
}