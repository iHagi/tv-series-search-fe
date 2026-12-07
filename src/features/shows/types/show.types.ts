export interface ShowSummary {
  id: number
  name: string
  imageUrl: string | null
  premieredYear: number | null
  rating: number | null
  genres: string[]
}

export interface ShowDetails extends ShowSummary {
  largeImageUrl: string | null
  summary: string | null
  status: string | null
  premiered: string | null
  ended: string | null
  broadcaster: string | null
  language: string | null
  runtime: number | null
  officialSite: string | null
}