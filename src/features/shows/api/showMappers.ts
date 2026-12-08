import type { ShowDetails, ShowSummary } from '../types/show.types'
import type { TvMazeShow } from '../types/tvmaze.types'

export function toShowSummary(show: TvMazeShow): ShowSummary {
  return {
    id: show.id,
    name: show.name,
    imageUrl: show.image?.medium ?? null,
    premieredYear: show.premiered ? new Date(show.premiered).getUTCFullYear() : null,
    rating: show.rating?.average ?? null,
    genres: show.genres ?? [],
  }
}

export function toShowDetails(show: TvMazeShow): ShowDetails {
  const summaryText = show.summary ? show.summary.replace(/<[^>]*>/g, '').trim() : null

  return {
    ...toShowSummary(show),
    largeImageUrl: show.image?.original ?? null,
    summary: summaryText || null,
    status: show.status || null,
    premiered: show.premiered || null,
    ended: show.ended || null,
    broadcaster: show.network?.name ?? show.webChannel?.name ?? null,
    language: show.language || null,
    runtime: show.runtime ?? show.averageRuntime ?? null,
    officialSite: show.officialSite || null,
  }
}
