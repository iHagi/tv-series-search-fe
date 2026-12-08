import type { TvMazeShow } from '../features/shows/types/tvmaze.types'

/** Returns a show in TV maze format. */
export function createTvMazeShow(overrides: Partial<TvMazeShow> = {}): TvMazeShow {
  return {
    id: 1,
    name: 'Night Harbour',
    genres: ['Drama', 'Mystery'],
    status: 'Ended',
    language: 'English',
    runtime: 45,
    averageRuntime: 45,
    premiered: '2014-03-09',
    ended: '2018-11-25',
    officialSite: 'https://example.com/night-harbour',
    rating: { average: 7.9 },
    network: { name: 'Example Network' },
    webChannel: null,
    image: {
      medium: 'https://images.example.com/medium/1.jpg',
      original: 'https://images.example.com/original/1.jpg',
    },
    summary: '<p>A lighthouse keeper uncovers <b>secrets</b> in a quiet town.</p>',
    ...overrides,
  }
}
